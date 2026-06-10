export default function RecentActivity() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        Recent Activity
      </h3>

      <ul className="space-y-4">
        <li>User created a lead</li>
        <li>Investor profile updated</li>
        <li>Report generated</li>
        <li>New support ticket opened</li>
      </ul>
    </div>
  );
}