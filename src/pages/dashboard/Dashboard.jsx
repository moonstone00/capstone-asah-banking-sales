import Card from '../../components/Card';
import { useNasabah } from '../../hooks/dashboard/useNasabah';
import DepositChart from '../../pages/dashboard/components/DepositChart';
import DepositDoughnutChart from '../../pages/dashboard/components/DepositDoughnutChart';
import WeeklyBarChart from '../../pages/dashboard/components/WeeklyBarChart';

export default function Dashboard() {

  const { data, isLoading, error } = useNasabah();

  console.log("Nasabah Data:", data);

  const totalYes = data ? data.filter(item => item.prediksi_result === "yes").length : 0;

  const totalNo = data ? data.filter(item => item.prediksi_result === "no").length : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="col-span-1 lg:col-span-2">
        <div className="flex flex-wrap items-center gap-7 mb-6">
          <Card color="bg-gradient-to-r from-[#d70eff] to-[#950ee4]" text={"Total Nasabah"} value={data?.length} to="/nasabah/table" />
          <Card color="bg-gradient-to-r from-[#6a5ace] to-[#7c4fde]" text={"Total Yes"} value={totalYes} to="/nasabah/table?prediksi=yes" />
          <Card color="bg-gradient-to-r from-[#36c9e1] to-[#089df3]" text={"Total No"} value={totalNo} to="/nasabah/table?prediksi=no" />
        </div>
        <DepositChart />
      </div>
  
      <div className="col-span-1 flex flex-col gap-6">
        <div className="w-full h-full">
          <WeeklyBarChart />
        </div>
        <div className="w-full">
          <DepositDoughnutChart />
        </div>
      </div>
    </div>
  );
}