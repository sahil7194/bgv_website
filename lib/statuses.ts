import { Check, Clock, FileWarning, TriangleAlert, type LucideIcon } from "lucide-react";

export type StatusKey = "cleared" | "progress" | "insufficient" | "discrepancy";

export const statuses: Record<StatusKey, { label: string; icon: LucideIcon }> = {
  cleared: { label: "Cleared", icon: Check },
  progress: { label: "In progress", icon: Clock },
  insufficient: { label: "Insufficient", icon: FileWarning },
  discrepancy: { label: "Discrepancy", icon: TriangleAlert },
};

export const statusColor = (key: StatusKey) => ({ color: `var(--color-${key})`, background: `var(--color-${key}-soft)` });
