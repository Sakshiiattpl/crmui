import { Lead } from "../types/lead.types";
import LeadStatusBadge from "./LeadStatusBadge";

interface Props {
  leads: Lead[];
  onViewLead: (lead: Lead) => void;
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
}

export default function LeadTable({
  leads,
  onViewLead,
  selectedIds,
  onSelectionChange,
}: Props) {
  const selectedSet = new Set(selectedIds);

  const toggleAll = (checked: boolean) => {
    onSelectionChange(checked ? leads.map((l) => l.id) : []);
  };

  const toggleOne = (id: string, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedIds, id]);
    } else {
      onSelectionChange(selectedIds.filter((x) => x !== id));
    }
  };

  const allChecked =
    leads.length > 0 && leads.every((l) => selectedSet.has(l.id));

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table className="w-full">
        <thead>
          <tr className="border-b bg-gray-50 text-left">
            <th className="p-4">
              <input
                type="checkbox"
                checked={allChecked}
                onChange={(e) => toggleAll(e.target.checked)}
              />
            </th>
            <th className="p-4">Name</th>
            <th className="p-4">Phone</th>
            <th className="p-4">Department</th>
            <th className="p-4">Source</th>
            <th className="p-4">Status</th>
            <th className="p-4">Created</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b">
              <td className="p-4">
                <input
                  type="checkbox"
                  checked={selectedSet.has(lead.id)}
                  onChange={(e) => toggleOne(lead.id, e.target.checked)}
                />
              </td>
              <td className="p-4">{lead.name}</td>
              <td className="p-4">{lead.phone}</td>
              <td className="p-4">{lead.department}</td>
              <td className="p-4">{lead.source}</td>
              <td className="p-4">
                <LeadStatusBadge status={lead.status} />
              </td>
              <td className="p-4">{lead.createdAt}</td>
              <td className="p-4">
                <button
                  onClick={() => onViewLead(lead)}
                  className="rounded-lg border px-3 py-1 hover:bg-gray-100"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}