import { statusColor, statuses, type StatusKey } from "@/lib/statuses";

export function StatusPill({ status }: { status: StatusKey }) {
  const { label, icon: Icon } = statuses[status];
  return (
    <span className="status" style={statusColor(status)}>
      <Icon size={13} strokeWidth={2.4} aria-hidden />
      {label}
    </span>
  );
}

export function StatusDot({ status, className = "" }: { status: StatusKey; className?: string }) {
  const { label, icon: Icon } = statuses[status];
  return (
    <span className={`dot ${className}`} style={statusColor(status)} title={label}>
      <Icon size={13} strokeWidth={2.6} aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}
