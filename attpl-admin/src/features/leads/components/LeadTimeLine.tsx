export default function LeadTimeline() {
  const events = [
    "Lead Created",
    "Lead Contacted",
    "Proposal Sent",
  ];

  return (
    <div>
      <h3 className="mb-4 font-semibold">
        Timeline
      </h3>

      <div className="space-y-4">
        {events.map((event) => (
          <div
            key={event}
            className="flex gap-3"
          >
            <div className="mt-2 h-2 w-2 rounded-full bg-[#7E3285]" />

            <p>{event}</p>
          </div>
        ))}
      </div>
    </div>
  );
}