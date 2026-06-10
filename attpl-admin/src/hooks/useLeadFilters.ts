import { useMemo } from "react";
import { Lead } from "@/features/leads/types/lead.types";

export function useLeadFilters(
  leads: Lead[],
  search: string,
  status: string
) {
  return useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        lead.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        lead.phone.includes(search);

      const matchesStatus =
        status === "ALL" ||
        lead.status === status;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [leads, search, status]);
}