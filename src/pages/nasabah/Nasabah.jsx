import React from 'react';
import LeadScoringDashboard from './components/LeadScoringDashboard';

export default function Nasabah() {
  return (
    <>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">
          Lead Scoring Dashboard
        </h1>
      </header>

      <LeadScoringDashboard />
    </>
  );
}
