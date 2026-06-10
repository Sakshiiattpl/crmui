export default function SystemStatus() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        System Status
      </h3>

      <div className="space-y-3">
        <p>API : 🟢 Online</p>
        <p>Database : 🟢 Healthy</p>
        <p>Redis : 🟢 Running</p>
      </div>
    </div>
  );
}