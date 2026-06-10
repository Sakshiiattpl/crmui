import { Lead } from "../types/lead.types";

interface Props {
  lead: Lead;
}

export default function LeadKanbanCard({ lead }: Props) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <h4 className="font-semibold">{lead.name}</h4>
      <p className="text-sm text-gray-500">{lead.phone}</p>
      <p className="mt-2 text-xs">{lead.department}</p>
    </div>
  );
}