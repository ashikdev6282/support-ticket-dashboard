
interface DashboardHeaderProps {
  totalTickets: number;
}

export default function DashboardHeader({
  totalTickets,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Support Tickets
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage and track customer support requests.
        </p>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white px-4 py-2">
        <p className="text-xs text-gray-500">
          Total tickets
        </p>

        <p className="text-xl font-bold text-gray-900">
          {totalTickets}
        </p>
      </div>
    </header>
  );
}
