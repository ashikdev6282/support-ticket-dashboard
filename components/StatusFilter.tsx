
import type { TicketStatus } from "@/types/ticket";

export type TicketFilter = "All" | TicketStatus;

interface StatusFilterProps {
  selectedStatus: TicketFilter;
  onStatusChange: (status: TicketFilter) => void;
}

const filters: TicketFilter[] = [
  "All",
  "Open",
  "In progress",
  "Resolved",
];

export default function StatusFilter({
  selectedStatus,
  onStatusChange,
}: StatusFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      aria-label="Filter tickets by status"
    >
      {filters.map((status) => (
        <button
          key={status}
          type="button"
          onClick={() => onStatusChange(status)}
          aria-pressed={selectedStatus === status}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
            selectedStatus === status
              ? "bg-gray-900 text-white"
              : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          {status}
        </button>
      ))}
    </div>
  );
}
    