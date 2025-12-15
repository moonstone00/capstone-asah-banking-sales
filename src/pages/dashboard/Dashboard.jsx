import Card from '../../components/Card';
import DepositChart from './components/DepositChart';
import DepositDoughnutChart from './components/DepositDoughnutChart';

export default function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {/* KPI Cards */}
      <div className="col-span-3 flex gap-6">
        <Card color="bg-gradient-to-r from-[#0f172a] to-[#0ea5a4]" />
        <Card color="bg-gradient-to-r from-[#1e3a8a] to-[#38bdf8]" />
      </div>

      {/* Line Chart */}
      <div className="col-span-2">
        <DepositChart />
      </div>

      {/* Doughnut Chart */}
      <div className="col-span-1">
        <DepositDoughnutChart />
      </div>
    </div>
  );
}
