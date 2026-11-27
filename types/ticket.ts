
export type TicketStatus = "Open" | "In progress" | "Resolved";

export interface Ticket {
  id: number;
  title: string;
  status: TicketStatus;
}
