import AIAnalysisPanel, { AIAnalysis } from '../AIAnalysisPanel';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function AIAnalysisPanelExample() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const mockAnalysis: AIAnalysis = {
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
    ],
  };

  const handleRun = () => {
    setLoading(true);
    setOpen(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="p-6">
      <Button onClick={handleRun}>Run AI Analysis</Button>
      <AIAnalysisPanel
        open={open}
        onClose={() => setOpen(false)}
        analysis={loading ? null : mockAnalysis}
        loading={loading}
        onApplySuggestions={() => {
          console.log('Apply suggestions clicked');
          setOpen(false);
        }}
      />
    </div>
  );
}
