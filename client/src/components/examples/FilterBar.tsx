import FilterBar from '../FilterBar';
import { useState } from 'react';

export default function FilterBarExample() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [personFilter, setPersonFilter] = useState('all');

  return (
    <div className="p-6">
      <FilterBar
        onAddBug={() => console.log('Add bug clicked')}
        onRunAI={() => console.log('AI Agent clicked')}
        onExport={(format) => console.log(`Export as ${format}`)}
        onStatusFilter={setStatusFilter}
        onPersonFilter={setPersonFilter}
        statusFilter={statusFilter}
        personFilter={personFilter}
      />
    </div>
  );
}
