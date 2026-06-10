"use client";

import { useState, useEffect, useMemo } from "react";
import { Lead, LeadStatus } from "../types/lead.types";
import { mockLeads } from "../data/mockLeads";

interface UseLeadsOptions {
  search?: string;
  status?: LeadStatus | "";
  department?: string;
  page?: number;
  perPage?: number;
}

export function useLeads(options: UseLeadsOptions = {}) {
  const { search = "", status = "", department = "", page = 1, perPage = 8 } = options;

  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter leads based on search / status / department
  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        !search ||
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.phone.includes(search);

      const matchesStatus = !status || lead.status === status;
      const matchesDept =
        !department ||
        lead.department.toLowerCase() === department.toLowerCase();

      return matchesSearch && matchesStatus && matchesDept;
    });
  }, [leads, search, status, department]);

  // Paginate filtered results
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  // Add a new lead (prepend so it shows up first)
  const addLead = (data: Omit<Lead, "id" | "createdAt">) => {
    const newLead: Lead = {
      ...data,
      id: String(Date.now()),
      createdAt: new Date().toISOString().split("T")[0],
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  // Update an existing lead by id
  const updateLead = (id: string, data: Partial<Lead>) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, ...data } : lead))
    );
  };

  // Delete a lead by id
  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  };

  // Delete multiple leads
  const deleteLeads = (ids: string[]) => {
    const idSet = new Set(ids);
    setLeads((prev) => prev.filter((lead) => !idSet.has(lead.id)));
  };

  return {
    leads: paginated,       // current page of filtered leads
    allLeads: leads,        // full unfiltered list (useful for kanban/analytics)
    filteredLeads: filtered, // all filtered leads (for analytics counts)
    loading,
    error,
    totalPages,
    totalCount: filtered.length,
    addLead,
    updateLead,
    deleteLead,
    deleteLeads,
  };
}