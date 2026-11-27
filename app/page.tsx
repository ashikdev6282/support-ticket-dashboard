
"use client";

import { useEffect, useState } from "react";

import DashboardHeader from "@/components/DashboardHeader";
import StatusFilter, {
  type TicketFilter,
} from "@/components/StatusFilter";
import TicketList from "@/components/TicketList";

import {
  getTickets,
  updateTicketStatus,
} from "@/lib/mock-api";

import type {
  Ticket,
  TicketStatus,
} from "@/types/ticket";

export default function Home() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const [selectedStatus, setSelectedStatus] =
    useState<TicketFilter>("All");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  // Fetch tickets when the page loads
  useEffect(() => {
    let isMounted = true;

    async function loadTickets() {
      try {
        setLoading(true);
        setError(null);

        const data = await getTickets();

        if (isMounted) {
          setTickets(data);
        }
      } catch {
        if (isMounted) {
          setError(
            "Unable to load tickets. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadTickets();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save ticket status through the mock API
  async function handleSaveStatus(
    ticketId: number,
    newStatus: TicketStatus
  ): Promise<Ticket> {
    const updatedTicket = await updateTicketStatus(
      ticketId,
      newStatus
    );

    // Update the main ticket list only after API success
    setTickets((currentTickets) =>
      currentTickets.map((ticket) =>
        ticket.id === ticketId
          ? updatedTicket
          : ticket
      )
    );

    return updatedTicket;
  }

  // Filter tickets
  const filteredTickets =
    selectedStatus === "All"
      ? tickets
      : tickets.filter(
          (ticket) => ticket.status === selectedStatus
        );

  // Calculate ticket counts
  const openCount = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In progress"
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8">

      <div className="mx-auto max-w-6xl space-y-8">

        <DashboardHeader totalTickets={tickets.length} />

        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">
              Open Tickets
            </p>
            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {openCount}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">
              In Progress
            </p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {progressCount}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">
              Resolved
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {resolvedCount}
            </h2>
          </div>

        </section>

        {/* Manage Tickets */}
        <section className="space-y-5">

          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Manage Tickets
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View and update your support requests.
            </p>
          </div>

          <StatusFilter
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
          />

          {/* Loading */}
          {loading && (
            <div
              className="rounded-xl border border-gray-200 bg-white p-10 text-center"
              role="status"
            >
              Loading tickets...
            </div>
          )}

          {/* Loading Error */}
          {!loading && error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700"
            >
              {error}
            </div>
          )}

          {/* Ticket List */}
          {!loading && !error && filteredTickets.length > 0 && (
            <TicketList
              tickets={filteredTickets}
              onSave={handleSaveStatus}
            />
          )}

          {/* Empty State */}
          {!loading &&
            !error &&
            filteredTickets.length === 0 && (
              <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">

                <h3 className="font-semibold text-gray-900">
                  No tickets found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  There are no tickets with the selected status.
                </p>

              </div>
            )}

        </section>

      </div>

    </main>
  );
}
