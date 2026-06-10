import { Lead } from "../types/lead.types";
import LeadFunnel from "./LeadFunnel";
import LeadSourceChart from "./LeadSourcesChart";
import LeadDepartmentChart from "./LeasdDepartmentChart";

interface Props {
  leads: Lead[];
}

export default function LeadAnalytics({ leads }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <LeadFunnel leads={leads} />
        <LeadSourceChart leads={leads} />
      </div>
      <LeadDepartmentChart leads={leads} />
    </div>
  );
}