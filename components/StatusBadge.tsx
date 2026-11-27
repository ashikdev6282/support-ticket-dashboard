
import type { TicketStatus } from "@/types/ticket";

interface StatusBadgeProps {
  status: TicketStatus;
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const statusStyles: Record<TicketStatus, string> = {
    Open: "bg-amber-100 text-amber-800",
    "In progress": "bg-blue-100 text-blue-800",
    Resolved: "bg-green-100 text-green-800",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
