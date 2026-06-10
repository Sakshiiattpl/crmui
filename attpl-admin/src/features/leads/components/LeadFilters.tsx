import { LeadStatus } from "../types/lead.types";

interface Props {
  search: string;
  status: LeadStatus | "";
  department: string;
  onSearchChange: (val: string) => void;
  onStatusChange: (val: LeadStatus | "") => void;
  onDepartmentChange: (val: string) => void;
}

export default function LeadFilters({
  search,
  status,
  department,
  onSearchChange,
  onStatusChange,
  onDepartmentChange,
}: Props) {
  return (
    <div className="flex flex-wrap gap-4 rounded-2xl bg-white p-4 shadow-sm">
      <input
        placeholder="Search lead..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="rounded-lg border px-4 py-2"
      />

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value as LeadStatus | "")}
        className="rounded-lg border px-4 py-2"
      >
        <option value="">All Status</option>
        <option value="NEW">NEW</option>
        <option value="CONTACTED">CONTACTED</option>
        <option value="QUALIFIED">QUALIFIED</option>
        <option value="PROPOSAL">PROPOSAL</option>
        <option value="NEGOTIATION">NEGOTIATION</option>
        <option value="WON">WON</option>
        <option value="LOST">LOST</option>
      </select>

      <select
        value={department}
        onChange={(e) => onDepartmentChange(e.target.value)}
        className="rounded-lg border px-4 py-2"
      >
        <option value="">All Departments</option>
        <option value="EMS">EMS</option>
        <option value="AGRITECH">AGRITECH</option>
        <option value="FINANCE">FINANCE</option>
        <option value="HEALTHCARE">HEALTHCARE</option>
      </select>
    </div>
  );
}