import { Lead } from "../types/lead.types";

interface Props {
  leads: Lead[];
}

export default function LeadSourceChart({ leads }: Props) {
  const sources = ["Website", "WhatsApp", "Referral", "Campaign"];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-6 text-lg font-semibold">Lead Sources</h3>

      <div className="space-y-4">
        {sources.map((source) => {
          const count = leads.filter((l) => l.source === source).length;
          return (
            <div key={source} className="flex justify-between">
              <span>{source}</span>
              <span>{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}