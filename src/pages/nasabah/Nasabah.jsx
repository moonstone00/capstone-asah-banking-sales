import React, { useEffect } from 'react';
import LeadScoringDashboard from './components/LeadScoringDashboard';
import { useTable } from '../../hooks/nasabah/sales/useTable';

export default function Nasabah() {
  const { fetchNasabah, data, isLoading, isError, error } = useTable();

  useEffect(() => {
    console.log('Fetching nasabah data...', data);
  }, [data])

  return (
    <>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-white text-4xl font-semibold">
          Lead Scoring Dashboard
        </h1>
      </header>


      <LeadScoringDashboard />
    </>
  );
}
