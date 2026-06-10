import { Lead } from "../types/lead.types";
import LeadKanbanColumn from "./LeadKanbanColumn";

interface Props {
  leads: Lead[];
}

const columns = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
];

export default function LeadKanbanBoard({
  leads,
}: Props) {
  return (
    <div
      className="
      flex
      gap-6
      overflow-x-auto
      pb-4
      "
    >
      {columns.map((status) => (
        <LeadKanbanColumn
          key={status}
          title={status}
          leads={leads.filter(
            (lead) =>
              lead.status === status
          )}
        />
      ))}
    </div>
  );
}