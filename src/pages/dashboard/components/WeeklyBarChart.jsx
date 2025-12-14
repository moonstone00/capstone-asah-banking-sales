// components/WeeklyBarChart.jsx
import React, { useRef, useEffect, useState, useMemo } from "react";
import Chart from "chart.js/auto";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useChartWeek } from "../../../hooks/dashboard/useChartWeek";

export default function WeeklyBarChart() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const role =
    localStorage.getItem("role") ||
    localStorage.getItem("user") ||
    "sales";

  // Default awal minggu
  const [selectedDate, setSelectedDate] = useState(dayjs().startOf("week"));

  const { data: chartData, isLoading } = useChartWeek(selectedDate);

  // Labe 7 hari
  const labels = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) =>
        dayjs(selectedDate).add(i, "day").format("ddd, DD")
      ),
    [selectedDate]
  );

  // Hitung axis dinamis dan default 0-5
  const maxValue = useMemo(() => {
    if (!chartData || chartData.length === 0) return 5;
    const max = Math.max(...chartData);
    // Naikkan batas agar grafik tidak mentok
    return max <= 5 ? 5 : Math.ceil(max / 5) * 5;
  }, [chartData]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1f2937",
        titleColor: "#fff",
        bodyColor: "#e5e7eb",
        borderColor: "#374151",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#d1d5db",
          font: { size: 12 },
        },
        grid: {
          display: true,
          color: "rgba(255,255,255,0.08)",
        },
      },
      y: {
        beginAtZero: true,
        max: maxValue,
        ticks: {
          stepSize: maxValue <= 5 ? 1 : Math.ceil(maxValue / 5),
          color: "#d1d5db",
          precision: 0,
        },
        grid: {
          display: true,
          color: "rgba(255,255,255,0.1)",
        },
      },
    },
  };

  const textFieldSx = {
    "& .MuiInputBase-root": {
      color: "#f1f1f1",
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "#f1f1f1 !important",
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "#f1f1f1 !important",
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "#f1f1f1 !important",
      },
    },
    "& .MuiInputLabel-root": { 
      color: "#f1f1f1 !important",
    },
    "& .MuiSvgIcon-root": { 
      color: "#f1f1f1 !important",
    },
  };

  // Render Chart
  useEffect(() => {
    if (!chartRef.current || isLoading) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext("2d");

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Aktivitas Harian",
            data:
              chartData && chartData.length === 7
                ? chartData
                : Array(7).fill(0),
            backgroundColor: "rgba(56, 189, 248, 0.6)",
            borderColor: "rgb(56, 189, 248)",
            borderWidth: 1,
            borderRadius: 6,
            barPercentage: 0.6,
            categoryPercentage: 0.7,
          },
        ],
      },
      options,
    });

    return () => chartInstance.current?.destroy();
  }, [chartData, labels, isLoading, maxValue]);

  const handleDateChange = (date) => {
    if (date) setSelectedDate(date.startOf("week"));
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="bg-[#161c32] p-6 rounded-xl shadow-xl h-full flex flex-col">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white text-xl font-semibold">
            Weekly Alerts{" "}
            <span className="text-sky-400 text-sm">
              ({role === "admin" ? "Admin" : "Sales"})
            </span>
          </h2>

          <DatePicker
            label="Awal Minggu"
            value={selectedDate}
            onChange={handleDateChange}
            className="text-white"
          
            views={["day", "month", "year"]}
            slotProps={{ textField: { size: "small", readOnly: true } }}
            sx={textFieldSx}
          />
        </div>

        {/* CHART */}
        <div style={{ height: 300 }} className="relative">
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-slate-300">Memuat data...</p>
            </div>
          ) : (
            <canvas ref={chartRef} />
          )}

          {!isLoading &&
            (!chartData || chartData.every((v) => v === 0)) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* <img src="/assets/database.png" width={60} /> */}
                <p className="text-[#089df3] text-sm mt-2">This week's data is empty</p>
              </div>
            )}
        </div>
      </div>
    </LocalizationProvider>
  );
}
