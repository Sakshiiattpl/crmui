import { Lead } from "../types/lead.types";

interface Props {
  leads: Lead[];
}

export default function LeadFunnel({ leads }: Props) {
  const stages = ["NEW", "CONTACTED", "QUALIFIED", "WON"];
  const max = leads.length || 1;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-6 text-lg font-semibold">Lead Funnel</h3>

      <div className="space-y-4">
        {stages.map((stage) => {
          const count = leads.filter((l) => l.status === stage).length;
          return (
            <div key={stage}>
              <div className="flex justify-between text-sm">
                <span>{stage}</span>
                <span>{count}</span>
              </div>
              <div className="mt-2 h-3 rounded bg-gray-100">
                <div
                  className="h-3 rounded bg-[#7E3285]"
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}