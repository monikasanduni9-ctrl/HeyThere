import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Sparkles, Download } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface FilterBarProps {
  onAddBug: () => void;
  onRunAI: () => void;
  onExport: (format: 'csv' | 'json') => void;
  onStatusFilter: (status: string) => void;
  onPersonFilter: (person: string) => void;
  statusFilter: string;
  personFilter: string;
}

export default function FilterBar({
  onAddBug,
  onRunAI,
  onExport,
  onStatusFilter,
  onPersonFilter,
  statusFilter,
  personFilter,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
      <div className="flex flex-wrap items-center gap-4">
        <Select value={statusFilter} onValueChange={onStatusFilter}>
          <SelectTrigger className="w-40" data-testid="select-status-filter">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="fixed">Fixed</SelectItem>
            <SelectItem value="verified">Verified</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>

        <Select value={personFilter} onValueChange={onPersonFilter}>
          <SelectTrigger className="w-40" data-testid="select-person-filter">
            <SelectValue placeholder="All People" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All People</SelectItem>
            <SelectItem value="unassigned">Unassigned</SelectItem>
            <SelectItem value="john">John Doe</SelectItem>
            <SelectItem value="sarah">Sarah Smith</SelectItem>
            <SelectItem value="mike">Mike Johnson</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={onAddBug} data-testid="button-add-bug">
          <Plus className="h-4 w-4" />
          Add Bug
        </Button>
        <Button onClick={onRunAI} variant="default" className="px-6" data-testid="button-ai-agent">
          <Sparkles className="h-4 w-4" />
          AI Agent
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" data-testid="button-export">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onExport('csv')} data-testid="menu-export-csv">
              <Download className="h-4 w-4" />
              Export as CSV
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onExport('json')} data-testid="menu-export-json">
              <Download className="h-4 w-4" />
              Export as JSON
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
