export default function QuickActions() {
  const actions = [
    "Add User",
    "Create Lead",
    "Add Investor",
    "Generate Report",
  ];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        Quick Actions
      </h3>

      <div className="grid gap-3">
        {actions.map((action) => (
          <button
            key={action}
            className="rounded-lg border p-3 text-left hover:bg-gray-50"
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}