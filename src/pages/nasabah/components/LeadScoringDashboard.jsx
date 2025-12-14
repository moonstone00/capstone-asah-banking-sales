// components/LeadScoringDashboard.jsx
import React, { useMemo, useState } from "react";
import FilterBar from "./FilterBar";
import LeadsTable from "./LeadsTable";

// IMPORT kedua hook useTable (nama fungsi sama, tapi path beda)
import { useTable as useTableAdmin } from "../../../hooks/nasabah/admin/useTable.js";
import { useTable as useTableSales } from "../../../hooks/nasabah/sales/useTable.js";

export default function LeadScoringDashboard({ dataNasabah: initialDataFromParent, isLoading: parentLoading }) {
  const role = localStorage.getItem("role") || localStorage.getItem("user") || "sales";

  // pilih hook sesuai role (admin -> GET /nasabah, sales -> GET /nasabah/me)
  const adminHook = useTableAdmin();
  const salesHook = useTableSales();

  const dataNasabah = role === "admin" ? (adminHook.data ?? []) : (salesHook.data ?? []);
  const isLoading = role === "admin" ? adminHook.isLoading : salesHook.isLoading;

  const [searchName, setSearchName] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [scoreFilter, setScoreFilter] = useState("All");

  const filteredLeads = useMemo(() => {
  const arr = Array.isArray(dataNasabah) ? dataNasabah : [];
  const s = (searchName || "").trim().toLowerCase();

  return arr.filter((item) => {
    const pred = String(item.prediksi_result ?? "").toLowerCase();

    // ❌ BLOKIR INI DIHAPUS
    // if (role === "sales" && pred !== "yes") return false;

    // SEARCH
    if (s) {
      const matchName = String(item.customer_name ?? "").toLowerCase().includes(s);
      const matchContact = String(item.contact_info ?? "").toLowerCase().includes(s);
      const matchPred = pred.includes(s);

      if (role === "sales") {
        // sales tetap tidak search berdasarkan prediction (opsional)
        if (!matchName && !matchContact) return false;
      } else {
        if (!matchName && !matchContact && !matchPred) return false;
      }
    }

    // STATUS filter
    if (statusFilter !== "All") {
      if (String(item.status ?? "") !== statusFilter) return false;
    }

    // SCORE / PREDICTION filter
    if (scoreFilter !== "All") {
      if (String(item.prediksi_result ?? "") !== scoreFilter) return false;
    }

    return true;
  });
}, [dataNasabah, searchName, statusFilter, scoreFilter, role]);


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
          onReset={() => {
            setSearchName("");
            setStatusFilter("All");
            setScoreFilter("All");
          }}
        />

        <LeadsTable data={filteredLeads} totalLeads={filteredLeads.length} role={role} />
      </div>
    </div>
  );
}
