
"use client";

import { useState } from "react";

import type { Ticket, TicketStatus } from "@/types/ticket";
import StatusBadge from "./StatusBadge";

interface TicketItemProps {
  ticket: Ticket;
  onSave: (
    ticketId: number,
    newStatus: TicketStatus
  ) => Promise<Ticket>;
}

const statuses: TicketStatus[] = [
  "Open",
  "In progress",
  "Resolved",
];

export default function TicketItem({
  ticket,
  onSave,
}: TicketItemProps) {
  // User's selected status
  const [pendingStatus, setPendingStatus] =
    useState<TicketStatus>(ticket.status);

  // Save operation state
  const [saving, setSaving] = useState(false);

  // Error message
  const [error, setError] = useState<string | null>(null);

  const hasChanges = pendingStatus !== ticket.status;

  async function handleSave() {
    if (!hasChanges || saving) return;

    try {
      setSaving(true);
      setError(null);

      // Call the parent component's save function
      const updatedTicket = await onSave(
        ticket.id,
        pendingStatus
      );

      // Update the pending status after successful save
      setPendingStatus(updatedTicket.status);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );

    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="border-b border-gray-100 px-5 py-5 last:border-b-0">

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        {/* Ticket Information */}
        <div>
          <p className="text-xs font-medium text-gray-400">
            TICKET #{ticket.id}
          </p>

          <h3 className="mt-1 text-sm font-semibold text-gray-900">
            {ticket.title}
          </h3>
        </div>

        {/* Saved Status and Update Controls */}
        <div className="flex flex-col gap-3 sm:items-end">

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">
              Saved status:
            </span>

            <StatusBadge status={ticket.status} />
          </div>

          <div className="flex flex-wrap items-center gap-2">

            <label
              htmlFor={`status-${ticket.id}`}
              className="sr-only"
            >
              Change status for ticket {ticket.id}
            </label>

            <select
              id={`status-${ticket.id}`}
              value={pendingStatus}
              disabled={saving}
              onChange={(e) => {
                setPendingStatus(
                  e.target.value as TicketStatus
                );
                setError(null);
              }}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSave}
              disabled={!hasChanges || saving}
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving
                ? "Saving..."
                : error
                  ? "Retry"
                  : "Save"}
            </button>

          </div>

        </div>

      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

    </div>
  );
}
