import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useEffect } from "react";
import type { Bug } from "./BugTable";

interface BugFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (bug: Partial<Bug>) => void;
  bug?: Bug | null;
}

export default function BugFormModal({ open, onClose, onSave, bug }: BugFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('open');
  const [responsiblePerson, setResponsiblePerson] = useState('');

  useEffect(() => {
    if (bug) {
      setTitle(bug.title);
      setDescription(bug.description);
      setStatus(bug.status || 'open');
      setResponsiblePerson(bug.responsiblePerson || 'unassigned');
    } else {
      setTitle('');
      setDescription('');
      setStatus('open');
      setResponsiblePerson('unassigned');
    }
  }, [bug, open]);

  const handleSave = () => {
    onSave({
      id: bug?.id,
      title,
      description,
      status,
      responsiblePerson: responsiblePerson === 'unassigned' ? '' : responsiblePerson,
      date: bug?.date || new Date(),
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{bug ? 'Edit Bug' : 'Add New Bug'}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief description of the bug"
              data-testid="input-bug-title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of the bug, steps to reproduce, expected vs actual behavior..."
              className="resize-none h-24"
              data-testid="input-bug-description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger id="status" data-testid="select-bug-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="fixed">Fixed</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="person">Responsible Person</Label>
              <Select value={responsiblePerson} onValueChange={setResponsiblePerson}>
                <SelectTrigger id="person" data-testid="select-bug-person">
                  <SelectValue placeholder="Select person" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unassigned">Unassigned</SelectItem>
                  <SelectItem value="John Doe">John Doe</SelectItem>
                  <SelectItem value="Sarah Smith">Sarah Smith</SelectItem>
                  <SelectItem value="Mike Johnson">Mike Johnson</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} data-testid="button-cancel">
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!title.trim()} data-testid="button-save">
            Save Bug
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
