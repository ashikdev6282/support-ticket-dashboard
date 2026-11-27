
import type { Ticket, TicketStatus } from "@/types/ticket";

// Initial ticket data
let tickets: Ticket[] = [
  {
    id: 101,
    title: "Invoice PDF fails to download",
    status: "Open",
  },
  {
    id: 102,
    title: "Update billing contact",
    status: "In progress",
  },
  {
    id: 103,
    title: "Duplicate confirmation email",
    status: "Resolved",
  },
];

// Simulate an API request delay
const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Fetch all tickets
export async function getTickets(): Promise<Ticket[]> {
  await delay(1000);

  return tickets.map((ticket) => ({ ...ticket }));
}

// Track failed save attempts
let hasFailedFirstSave = false;

// Update ticket status
export async function updateTicketStatus(
  ticketId: number,
  newStatus: TicketStatus
): Promise<Ticket> {
  await delay(1000);

  // First save attempt intentionally fails
  if (!hasFailedFirstSave) {
    hasFailedFirstSave = true;

    throw new Error(
      "Failed to save ticket status. Please try again."
    );
  }

  // Find the ticket
  const ticketIndex = tickets.findIndex(
    (ticket) => ticket.id === ticketId
  );

  if (ticketIndex === -1) {
    throw new Error("Ticket not found.");
  }

  // Update ticket status
  tickets[ticketIndex] = {
    ...tickets[ticketIndex],
    status: newStatus,
  };

  return { ...tickets[ticketIndex] };
}
