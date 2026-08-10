import { PRIORITY_LABELS, type Priority } from '@/lib/types';
import { SignalHigh, SignalMedium, SignalLow, CircleAlert, Minus } from 'lucide-react';

const STYLES: Record<Priority, { color: string; Icon: any }> = {
  urgent: { color: 'text-red-600', Icon: CircleAlert },
  high: { color: 'text-red-500', Icon: SignalHigh },
  medium: { color: 'text-amber-500', Icon: SignalMedium },
  low: { color: 'text-zinc-400', Icon: SignalLow },
  no_priority: { color: 'text-zinc-400', Icon: Minus },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { color, Icon } = STYLES[priority] || STYLES.no_priority;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${color}`}>
      <Icon className="h-3.5 w-3.5" />
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
