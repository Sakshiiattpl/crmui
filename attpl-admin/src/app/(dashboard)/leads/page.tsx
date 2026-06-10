"use client";

import { useState } from "react";

import LeadTable from "@/features/leads/components/LeadTable";
import LeadFilters from "@/features/leads/components/LeadFilters";
import LeadDetailsDrawer from "@/features/leads/components/LeadDetailsDrawer";
import LeadBulkActions from "@/features/leads/components/LeadBulkActions";
import LeadPagination from "@/features/leads/components/LeadPagination";
import LeadKanbanBoard from "@/features/leads/components/LeadKanbanBoard";
import LeadAnalytics from "@/features/leads/components/LeadAnalytics";

import { useLeads } from "@/features/leads/hooks/useLeads";
import { Lead, LeadStatus } from "@/features/leads/types/lead.types";

export default function LeadsPage() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"table" | "kanban" | "analytics">("table");

  // Filter state
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<LeadStatus | "">("");
  const [department, setDepartment] = useState("");

  // Selection state for bulk actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { leads, allLeads, filteredLeads, totalPages, addLead, updateLead, deleteLead, deleteLeads } =
    useLeads({ search, status, department, page, perPage: 8 });

  const handleViewLead = (lead: Lead) => {
    setSelectedLead(lead);
    setDrawerOpen(true);
  };

  const handleBulkDelete = () => {
    deleteLeads(selectedIds);
    setSelectedIds([]);
  };

  // Reset page to 1 whenever filters change
  const handleSearchChange = (val: string) => { setSearch(val); setPage(1); };
  const handleStatusChange = (val: LeadStatus | "") => { setStatus(val); setPage(1); };
  const handleDeptChange = (val: string) => { setDepartment(val); setPage(1); };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Leads</h1>
          <p className="text-gray-500">Manage customer leads</p>
        </div>

        <div className="flex items-center gap-3">
          {(["table", "kanban", "analytics"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-lg border px-4 py-2 capitalize ${
                view === v ? "bg-[#7E3285] text-white" : "bg-white"
              }`}
            >
              {v}
            </button>
          ))}

          <button
            onClick={() => setModalOpen(true)}
            className="rounded-xl bg-[#7E3285] px-5 py-3 text-white"
          >
            Add Lead
          </button>
        </div>
      </div>

      {/* Filters — pass handlers so filter state lives here */}
      <LeadFilters
        search={search}
        status={status}
        department={department}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
        onDepartmentChange={handleDeptChange}
      />

      {/* Bulk Actions */}
      <LeadBulkActions
        selectedCount={selectedIds.length}
        onDelete={handleBulkDelete}
        onClear={() => setSelectedIds([])}
      />

      {/* Views */}
      {view === "table" && (
        <LeadTable
          leads={leads}               // paginated + filtered
          onViewLead={handleViewLead}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
        />
      )}

      {view === "kanban" && (
        <LeadKanbanBoard leads={filteredLeads} />  // all filtered, not paginated
      )}

      {view === "analytics" && (
        <LeadAnalytics leads={filteredLeads} />    // all filtered for accurate counts
      )}

      {/* Pagination (hide on kanban/analytics) */}
      {view === "table" && (
        <LeadPagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Drawer */}
      <LeadDetailsDrawer
        lead={selectedLead}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onUpdate={updateLead}
      />
    </div>
  );
}