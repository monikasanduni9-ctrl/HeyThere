import BugTable, { Bug } from '../BugTable';

export default function BugTableExample() {
  const mockBugs: Bug[] = [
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
      description: '',
      status: '',
      responsiblePerson: '',
      date: new Date('2024-11-02'),
      missingStatus: true,
      missingPerson: true,
    },
  ];

  return (
    <div className="p-6">
      <BugTable
        bugs={mockBugs}
        onEdit={(bug) => console.log('Edit bug:', bug.id)}
        onDelete={(id) => console.log('Delete bug:', id)}
      />
    </div>
  );
}
