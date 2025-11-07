import { useState } from 'react';
import MetricCard from '@/components/MetricCard';
import FilterBar from '@/components/FilterBar';
import BugTable, { Bug } from '@/components/BugTable';
import BugFormModal from '@/components/BugFormModal';
import AIAnalysisPanel, { AIAnalysis } from '@/components/AIAnalysisPanel';
import { Bug as BugIcon, CheckCircle2, AlertCircle } from 'lucide-react';

export default function HomePage() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [personFilter, setPersonFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [editingBug, setEditingBug] = useState<Bug | null>(null);

  const [bugs, setBugs] = useState<Bug[]>([
    {
      id: 'BUG-001',
      title: 'Login button not responding on mobile',
      description: 'Users report that the login button does not respond when tapped on iOS devices',
      status: 'open',
      responsiblePerson: 'John Doe',
      date: new Date('2024-11-05'),
    },
    {
      id: 'BUG-002',
      title: 'Memory leak in dashboard',
      description: 'Dashboard page causes browser to slow down after 10 minutes of use',
      status: 'in-progress',
      responsiblePerson: 'Sarah Smith',
      date: new Date('2024-11-04'),
    },
    {
      id: 'BUG-003',
      title: 'Login button not responding on mobile',
      description: 'Duplicate of BUG-001',
      status: 'fixed',
      responsiblePerson: 'Mike Johnson',
      date: new Date('2024-11-03'),
      hasDuplicate: true,
    },
    {
      id: 'BUG-004',
      title: 'Export to CSV fails with large datasets',
      description: 'When exporting more than 1000 rows, the CSV export hangs',
      status: '',
      responsiblePerson: '',
      date: new Date('2024-11-02'),
      missingStatus: true,
      missingPerson: true,
    },
    {
      id: 'BUG-005',
      title: 'Dark mode toggle not persisting',
      description: 'User preference for dark mode is not saved after page reload',
      status: 'fixed',
      responsiblePerson: 'Sarah Smith',
      date: new Date('2024-11-01'),
    },
    {
      id: 'BUG-006',
      title: 'API timeout on reports endpoint',
      description: 'Reports page times out when loading data for last month',
      status: 'verified',
      responsiblePerson: 'John Doe',
      date: new Date('2024-10-30'),
    },
    {
      id: 'BUG-007',
      title: 'Search functionality returns wrong results',
      description: 'Search bar returns unrelated items when searching for specific terms',
      status: 'closed',
      responsiblePerson: 'Mike Johnson',
      date: new Date('2024-10-28'),
    },
  ]);

  const [aiAnalysis] = useState<AIAnalysis>({
    missingFields: [
      {
        bugId: 'BUG-004',
        title: 'Export to CSV fails with large datasets',
        issues: ['Missing Status', 'Missing Responsible Person'],
      },
    ],
    duplicates: [
      {
        bugIds: ['BUG-001', 'BUG-003'],
        title: 'Login button not responding on mobile',
        similarity: 95,
      },
    ],
    suggestions: [
      {
        bugId: 'BUG-001',
        title: 'Login button not responding on mobile',
        suggestedStatus: 'in-progress',
        suggestedPerson: 'John Doe',
        summary: 'This appears to be a critical UI bug affecting mobile users. Recommend prioritizing and assigning to frontend team.',
      },
      {
        bugId: 'BUG-002',
        title: 'Memory leak in dashboard',
        suggestedStatus: 'open',
        summary: 'Performance issue that may require profiling and memory analysis. Consider using browser dev tools to identify the source.',
      },
      {
        bugId: 'BUG-004',
        title: 'Export to CSV fails with large datasets',
        suggestedStatus: 'open',
        suggestedPerson: 'Sarah Smith',
        summary: 'Data handling issue that needs optimization. Likely requires implementing pagination or streaming for large exports.',
      },
    ],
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
      setBugs(bugs.map(b => b.id === editingBug.id ? { ...b, ...bugData } : b));
      console.log('Updated bug:', editingBug.id);
    } else {
      const newBug: Bug = {
        id: `BUG-${String(bugs.length + 1).padStart(3, '0')}`,
        title: bugData.title || '',
        description: bugData.description || '',
        status: bugData.status || 'open',
        responsiblePerson: bugData.responsiblePerson || '',
        date: new Date(),
      };
      setBugs([...bugs, newBug]);
      console.log('Added new bug:', newBug.id);
    }
  };

  const handleDeleteBug = (id: string) => {
    setBugs(bugs.filter(b => b.id !== id));
    console.log('Deleted bug:', id);
  };

  const handleRunAI = () => {
    setAiLoading(true);
    setAiPanelOpen(true);
    setTimeout(() => setAiLoading(false), 2000);
  };

  const handleExport = (format: 'csv' | 'json') => {
    console.log(`Exporting ${bugs.length} bugs as ${format.toUpperCase()}`);
    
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
          bug.date.toISOString().split('T')[0],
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
  };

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
        analysis={aiLoading ? null : aiAnalysis}
        loading={aiLoading}
        onApplySuggestions={() => {
          console.log('Applying AI suggestions...');
          setAiPanelOpen(false);
        }}
      />
    </div>
  );
}
