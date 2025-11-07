import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, AlertTriangle } from "lucide-react";
import { format } from "date-fns";

export interface Bug {
  id: string;
  title: string;
  description: string;
  status: string;
  responsiblePerson: string;
  date: Date;
  hasDuplicate?: boolean;
  missingStatus?: boolean;
  missingPerson?: boolean;
}

interface BugTableProps {
  bugs: Bug[];
  onEdit: (bug: Bug) => void;
  onDelete: (id: string) => void;
}

const statusVariants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  open: "destructive",
  "in-progress": "default",
  fixed: "secondary",
  verified: "outline",
  closed: "outline",
};

const statusColors: Record<string, string> = {
  open: "bg-destructive text-destructive-foreground",
  "in-progress": "bg-primary text-primary-foreground",
  fixed: "bg-chart-2 text-white",
  verified: "bg-chart-3 text-white",
  closed: "bg-muted text-muted-foreground",
};

export default function BugTable({ bugs, onEdit, onDelete }: BugTableProps) {
  if (bugs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No bugs found</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Get started by adding your first bug report
        </p>
        <Button onClick={() => console.log('Add first bug')} data-testid="button-add-first-bug">
          <Plus className="h-4 w-4" />
          Add First Bug
        </Button>
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground w-20">
                ID
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Title
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground w-32">
                Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground w-40">
                Responsible
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground w-32">
                Date
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground w-24">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {bugs.map((bug) => (
              <tr
                key={bug.id}
                className={`border-b hover-elevate ${bug.hasDuplicate ? 'border-l-4 border-l-destructive' : ''}`}
                data-testid={`row-bug-${bug.id}`}
              >
                <td className="px-4 py-4">
                  <span className="font-mono text-sm" data-testid={`text-bug-id-${bug.id}`}>
                    {bug.id}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <p className="font-medium text-sm" data-testid={`text-bug-title-${bug.id}`}>
                        {bug.title}
                      </p>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {bug.description}
                      </p>
                    </div>
                    {bug.hasDuplicate && (
                      <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0" />
                    )}
                  </div>
                </td>
                <td className="px-4 py-4">
                  {bug.missingStatus ? (
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span className="text-sm text-muted-foreground">Missing</span>
                    </div>
                  ) : (
                    <Badge className={statusColors[bug.status] || "bg-muted text-muted-foreground"} data-testid={`badge-status-${bug.id}`}>
                      {bug.status}
                    </Badge>
                  )}
                </td>
                <td className="px-4 py-4">
                  {bug.missingPerson ? (
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span className="text-sm text-muted-foreground">Unassigned</span>
                    </div>
                  ) : (
                    <span className="text-sm" data-testid={`text-person-${bug.id}`}>
                      {bug.responsiblePerson}
                    </span>
                  )}
                </td>
                <td className="px-4 py-4">
                  <span className="font-mono text-sm" data-testid={`text-date-${bug.id}`}>
                    {format(bug.date, 'MMM d, yyyy')}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onEdit(bug)}
                      data-testid={`button-edit-${bug.id}`}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onDelete(bug.id)}
                      data-testid={`button-delete-${bug.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}
