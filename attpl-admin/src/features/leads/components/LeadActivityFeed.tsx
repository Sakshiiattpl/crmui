interface Activity {
  id: string;
  action: string;
  user: string;
  timestamp: string;
}

const activities: Activity[] = [
  {
    id: "1",
    action: "Lead Created",
    user: "Admin",
    timestamp: "2 mins ago",
  },
  {
    id: "2",
    action: "Status Updated",
    user: "Rahul",
    timestamp: "1 hour ago",
  },
  {
    id: "3",
    action: "Assigned to Priya",
    user: "Admin",
    timestamp: "Yesterday",
  },
];

export default function LeadActivityFeed() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        Activity Feed
      </h3>

      <div className="space-y-4">
        {activities.map(
          (activity) => (
            <div
              key={activity.id}
              className="
              border-l-2
              border-[#7E3285]
              pl-4
              "
            >
              <p className="font-medium">
                {activity.action}
              </p>

              <p className="text-sm text-gray-500">
                {activity.user}
              </p>

              <p className="text-xs text-gray-400">
                {activity.timestamp}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}