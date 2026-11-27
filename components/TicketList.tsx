
import type { Ticket, TicketStatus } from "@/types/ticket";
import TicketItem from "./TicketItem";

interface TicketListProps {
  tickets: Ticket[];
  onSave: (
    ticketId: number,
    newStatus: TicketStatus
  ) => Promise<Ticket>;
}

export default function TicketList({
  tickets,
  onSave,
}: TicketListProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

      <div className="border-b border-gray-100 px-5 py-4">
        <h2 className="font-semibold text-gray-900">
          Ticket List
        </h2>
      </div>

      {tickets.map((ticket) => (
        <TicketItem
          key={ticket.id}
          ticket={ticket}
          onSave={onSave}
        />
      ))}

    </div>
  );
}
