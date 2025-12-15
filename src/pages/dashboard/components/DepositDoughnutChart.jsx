import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Box, Typography } from "@mui/material";

ChartJS.register(ArcElement, Tooltip, Legend);

const dataDeposito = {
  mengambil: 60,
  tidakMengambil: 40,
};

const DepositDoughnutChart = () => {
  const chartData = {
    labels: ["Mengambil Deposito", "Tidak Mengambil Deposito"],
    datasets: [
      {
        data: [dataDeposito.mengambil, dataDeposito.tidakMengambil],
        backgroundColor: ["#00BFFF", "#6A5ACD"],
        hoverBackgroundColor: ["#009ACD", "#483D8B"],
        borderColor: "#1e1e30",
        borderWidth: 5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: "#334155",
          font: { size: 14 },
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: "#ffffff",
        titleColor: "#0f172b",
        bodyColor: "#334155",
        borderColor: "#ffffff",
        borderWidth: 1,
        callbacks: {
          label: function (context) {
            let label = context.label || "";
            if (label) label += ": ";
            if (context.parsed !== null) label += context.parsed + "%";
            return label;
          },
        },
      },
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        p: 3,
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 10px 25px rgba(0,0,0,0.04)",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        Snapshot Deposito Nasabah
      </Typography>

      <Typography
        variant="body2"
        sx={{ color: "#64748b", mb: 3 }}
      >
        Ringkasan minat deposito saat ini
      </Typography>

      <Box sx={{ width: "100%", height: 260 }}>
        <Doughnut data={chartData} options={chartOptions} />
      </Box>
    </Box>
  );
};

export default DepositDoughnutChart;
