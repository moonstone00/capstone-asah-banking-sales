import React from 'react';
import Layout from '../../components/Layout';
import Card from '../../components/Card';
import DepositChart from '../../pages/dashboard/components/DepositChart';
import DepositDoughnutChart from '../../pages/dashboard/components/DepositDoughnutChart';

export default function Dashboard() {
  return (
    <Layout>
      <div className="grid grid-cols-3 gap-6">

        <div className="col-span-3">
          <div className="flex items-center gap-6 mb-6">
            <Card color="bg-gradient-to-r from-[#d70eff] to-[#950ee4]" />
            <Card color="bg-gradient-to-r from-[#36c9e1] to-[#089df3]" />
          </div>
        </div>
        <div className="col-span-2">
          <DepositChart />
        </div>

        <div className="col-span-1 text-white flex flex-col justify-end h-full">
          <div className="w-full">
            <DepositDoughnutChart />
          </div>
        </div>
      </div>
    </Layout>
  );
}
