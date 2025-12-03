// LeadScoringDashboard.jsx
import React, { useMemo, useState, useCallback } from "react";
import FilterBar from "./FilterBar";
import LeadsTable from "./LeadsTable";

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`; // cocok dengan input type="date"
};

const initialLeads = [
  {
    id: 1,
    name: "Sarah Anderson",
    Notelp: "0812-3456-7890",
    prediction: "Ya",
    status: "New",
    lastContact: "2024-01-15",
  },
  {
    id: 2,
    name: "Michael Chen",
    Notelp: "0812-3456-7890",
    prediction: "Ya",
    status: "Contacted",
    lastContact: "2024-01-14",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    Notelp: "0812-3456-7890",
    prediction: "Ya",
    status: "New",
    lastContact: "2024-01-13",
  },
  {
    id: 4,
    name: "David Thompson",
    Notelp: "0812-3456-7890",
    prediction: "Ya",
    status: "Contacted",
    lastContact: "2024-01-12",
  },
  {
    id: 5,
    name: "Jennifer Lee",
    Notelp: "0812-3456-7890",
    prediction: "Ya",
    status: "New",
    lastContact: "",
  },
  {
    id: 6,
    name: "Robert Martinez",
    Notelp: "0812-3456-7890",
    prediction: "Ya",
    status: "Contacted",
    lastContact: "2024-01-10",
  },
  {
    id: 7,
    name: "Jessica Park",
    Notelp: "0812-3456-7890",
    prediction: "Tidak",
    status: "New",
    lastContact: "2024-01-09",
  },
  {
    id: 8,
    name: "William Johnson",
    Notelp: "0812-3456-7890",
    prediction: "Tidak",
    status: "Contacted",
    lastContact: "2024-01-08",
  },
  {
    id: 9,
    name: "William Johnson",
    Notelp: "0812-3456-7890",
    prediction: "Tidak",
    status: "Contacted",
    lastContact: "2024-01-08",
  },
];

export default function LeadScoringDashboard() {
  const [leads, setLeads] = useState(initialLeads);

  // filter state
  const [searchName, setSearchName] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [scoreFilter, setScoreFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const handleResetFilters = () => {
    setSearchName("");
    setStatusFilter("All");
    setScoreFilter("All");
    setDateFrom("");
    setDateTo("");
  };

  const handleToggleStatus = useCallback((id) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== id) return lead;

        const wasNew = lead.status === "New";
        const newStatus = wasNew ? "Contacted" : "New";

        return {
          ...lead,
          status: newStatus,
          // update lastContact hanya saat berubah dari New -> Contacted
          lastContact: wasNew ? formatDate(new Date()) : "",
        };
      })
    );
  }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      if (
        searchName &&
        !lead.name.toLowerCase().includes(searchName.toLowerCase())
      ) {
        return false;
      }

      if (statusFilter !== "All" && lead.status !== statusFilter) {
        return false;
      }

      if (scoreFilter !== "All" && lead.prediction !== scoreFilter) {
        return false;
      }

      if (dateFrom || dateTo) {
        if (!lead.lastContact) return false;

        const contactDate = new Date(lead.lastContact);
        if (dateFrom && contactDate < new Date(dateFrom)) return false;
        if (dateTo && contactDate > new Date(dateTo)) return false;
      }

      return true;
    });
  }, [leads, searchName, statusFilter, scoreFilter, dateFrom, dateTo]);

  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-deposito text-slate-100 px-8 py-8">
      <div className="w-full max-w-[1600px] mx-auto px-4">
        <FilterBar
          search={searchName}
          onSearchChange={setSearchName}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          scoreFilter={scoreFilter}
          onScoreFilterChange={setScoreFilter}
          dateFrom={dateFrom}
          dateTo={dateTo}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          onReset={handleResetFilters}
        />

        <LeadsTable
          leads={filteredLeads}
          totalLeads={leads.length}
          onToggleStatus={handleToggleStatus}
        />
      </div>
    </div>
  );
}
