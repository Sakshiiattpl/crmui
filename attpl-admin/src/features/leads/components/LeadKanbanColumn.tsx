import { Lead } from "../types/lead.types";
import LeadKanbanCard from "./LeadKanbanCard";

interface Props {
  title: string;
  leads: Lead[];
}

export default function LeadKanbanColumn({ title, leads }: Props) {
  return (
    <div className="min-w-70 rounded-2xl bg-gray-100 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        <span className="rounded-full bg-white px-2 py-1 text-xs">
          {leads.length}
        </span>
      </div>

      <div className="space-y-3">
        {leads.map((lead) => (
          <LeadKanbanCard key={lead.id} lead={lead} />
        ))}
      </div>
    </div>
  );
}