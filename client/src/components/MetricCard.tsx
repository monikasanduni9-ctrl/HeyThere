import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: number;
  icon?: LucideIcon;
  variant?: "default" | "primary" | "success" | "warning" | "danger";
}

export default function MetricCard({ label, value, icon: Icon, variant = "default" }: MetricCardProps) {
  const variantColors = {
    default: "text-foreground",
    primary: "text-primary",
    success: "text-chart-2",
    warning: "text-chart-4",
    danger: "text-destructive",
  };

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
        </div>
        <p className={`text-4xl font-bold ${variantColors[variant]}`} data-testid={`metric-${label.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </p>
      </div>
    </Card>
  );
}
