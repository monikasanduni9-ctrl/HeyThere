import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import MetricCard from '@/components/MetricCard';
import FilterBar from '@/components/FilterBar';
import BugTable, { Bug } from '@/components/BugTable';
import BugFormModal from '@/components/BugFormModal';
import AIAnalysisPanel, { AIAnalysis } from '@/components/AIAnalysisPanel';
import { Bug as BugIcon, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function HomePage() {
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState('all');
  const [personFilter, setPersonFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [editingBug, setEditingBug] = useState<Bug | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);

  const { data: bugs = [], isLoading } = useQuery<Bug[]>({
    queryKey: ['/api/bugs'],
  });

  const createBugMutation = useMutation({
    mutationFn: async (bugData: Partial<Bug>) => {
      const res = await apiRequest('POST', '/api/bugs', bugData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bugs'] });
      toast({ title: 'Bug created successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to create bug', variant: 'destructive' });
    },
  });

  const updateBugMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Bug> }) => {
      const res = await apiRequest('PATCH', `/api/bugs/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bugs'] });
      toast({ title: 'Bug updated successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to update bug', variant: 'destructive' });
    },
  });

  const deleteBugMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/bugs/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bugs'] });
      toast({ title: 'Bug deleted successfully' });
    },
    onError: () => {
      toast({ title: 'Failed to delete bug', variant: 'destructive' });
    },
  });

  const analyzeBugsMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('POST', '/api/bugs/analyze');
      return await res.json();
    },
    onSuccess: (data: AIAnalysis) => {
      setAiAnalysis(data);
    },
    onError: (error: any) => {
      const message = error?.message || 'Failed to analyze bugs';
      toast({ 
        title: 'AI Analysis Failed', 
        description: message.includes('API key') ? 'Please configure your OpenAI API key' : message,
        variant: 'destructive' 
      });
    },
  });

  const filteredBugs = bugs.filter(bug => {
    const statusMatch = statusFilter === 'all' || 
      (statusFilter === 'unassigned' ? !bug.status : bug.status === statusFilter);
    const personMatch = personFilter === 'all' || 
      (personFilter === 'unassigned' ? !bug.responsiblePerson : 
       bug.responsiblePerson.toLowerCase().includes(personFilter));
    return statusMatch && personMatch;
  });

  const stats = {
    total: bugs.length,
    open: bugs.filter(b => b.status === 'open').length,
    fixed: bugs.filter(b => b.status === 'fixed').length,
    verified: bugs.filter(b => b.status === 'verified').length,
    unassigned: bugs.filter(b => !b.responsiblePerson || b.responsiblePerson === '').length,
  };

  const handleAddBug = () => {
    setEditingBug(null);
    setModalOpen(true);
  };

  const handleEditBug = (bug: Bug) => {
    setEditingBug(bug);
    setModalOpen(true);
  };

  const handleSaveBug = (bugData: Partial<Bug>) => {
    if (editingBug) {
      updateBugMutation.mutate({ id: editingBug.id, data: bugData });
    } else {
      createBugMutation.mutate(bugData);
    }
    setModalOpen(false);
  };

  const handleDeleteBug = (id: string) => {
    if (confirm('Are you sure you want to delete this bug?')) {
      deleteBugMutation.mutate(id);
    }
  };

  const handleRunAI = () => {
    setAiPanelOpen(true);
    analyzeBugsMutation.mutate();
  };

  const handleExport = (format: 'csv' | 'json') => {
    if (format === 'json') {
      const dataStr = JSON.stringify(bugs, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      const exportFileDefaultName = `bugs-export-${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    } else {
      const headers = ['ID', 'Title', 'Description', 'Status', 'Responsible Person', 'Date'];
      const csvRows = [
        headers.join(','),
        ...bugs.map(bug => [
          bug.id,
          `"${bug.title.replace(/"/g, '""')}"`,
          `"${bug.description.replace(/"/g, '""')}"`,
          bug.status,
          bug.responsiblePerson,
          new Date(bug.date).toISOString().split('T')[0],
        ].join(','))
      ];
      
      const csvStr = csvRows.join('\n');
      const dataUri = 'data:text/csv;charset=utf-8,'+ encodeURIComponent(csvStr);
      const exportFileDefaultName = `bugs-export-${new Date().toISOString().split('T')[0]}.csv`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
    }
    
    toast({ title: `Exported ${bugs.length} bugs as ${format.toUpperCase()}` });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading bugs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b h-16 flex items-center px-4 md:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold">QA Bug Tracker</h1>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 space-y-6 md:space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <MetricCard label="Total Bugs" value={stats.total} icon={BugIcon} />
          <MetricCard label="Open" value={stats.open} icon={AlertCircle} variant="warning" />
          <MetricCard label="Fixed" value={stats.fixed} icon={CheckCircle2} variant="success" />
          <MetricCard label="Verified" value={stats.verified} icon={CheckCircle2} variant="primary" />
          <MetricCard label="Unassigned" value={stats.unassigned} variant="danger" />
        </div>

        <FilterBar
          onAddBug={handleAddBug}
          onRunAI={handleRunAI}
          onExport={handleExport}
          onStatusFilter={setStatusFilter}
          onPersonFilter={setPersonFilter}
          statusFilter={statusFilter}
          personFilter={personFilter}
        />

        <BugTable
          bugs={filteredBugs}
          onEdit={handleEditBug}
          onDelete={handleDeleteBug}
        />
      </main>

      <BugFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveBug}
        bug={editingBug}
      />

      <AIAnalysisPanel
        open={aiPanelOpen}
        onClose={() => setAiPanelOpen(false)}
        analysis={aiAnalysis}
        loading={analyzeBugsMutation.isPending}
        onApplySuggestions={() => {
          toast({ title: 'AI suggestions noted', description: 'Review the analysis and update bugs manually' });
          setAiPanelOpen(false);
        }}
      />
    </div>
  );
}
