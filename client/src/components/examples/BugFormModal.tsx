import BugFormModal from '../BugFormModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function BugFormModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Bug Form</Button>
      <BugFormModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(bug) => {
          console.log('Saved bug:', bug);
          setOpen(false);
        }}
      />
    </div>
  );
}
