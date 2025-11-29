import React from "react";
import Layout from '../../components/Layout';
import LeadScoringDashboard from '../../pages/nasabah/components/LeadScoringDashboard';

export default function Nasabah() {
  return (
    <Layout>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">
          Lead Scoring Dashboard
        </h1>
      </header>

      <LeadScoringDashboard />
    </Layout>
  );
}