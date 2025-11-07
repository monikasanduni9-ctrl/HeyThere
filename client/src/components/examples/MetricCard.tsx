import MetricCard from '../MetricCard';
import { Bug, CheckCircle2, AlertCircle } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-6 p-6">
      <MetricCard label="Total Bugs" value={42} icon={Bug} />
      <MetricCard label="Open" value={15} icon={AlertCircle} variant="warning" />
      <MetricCard label="Fixed" value={20} icon={CheckCircle2} variant="success" />
      <MetricCard label="Verified" value={7} icon={CheckCircle2} variant="primary" />
      <MetricCard label="Unassigned" value={5} variant="danger" />
    </div>
  );
}
