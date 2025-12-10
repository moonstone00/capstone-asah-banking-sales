// pages/Nasabah.jsx
import React, { useEffect } from "react";
import LeadScoringDashboard from "./components/LeadScoringDashboard";
import { useTable as useTableAdmin } from "../../hooks/nasabah/admin/useTable.js";

export default function Nasabah() {
  const { data, isLoading, isError, error } = useTableAdmin();

  useEffect(() => {
    console.log("Fetching nasabah data...", data);
  }, [data]);

  return (
    <>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-white text-4xl font-semibold">Lead Scoring Dashboard</h1>
      </header>

      <LeadScoringDashboard dataNasabah={data} isLoading={isLoading} isError={isError} error={error} />
    </>
  );
}
