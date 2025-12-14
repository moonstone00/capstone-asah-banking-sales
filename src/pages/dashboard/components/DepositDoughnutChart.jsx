import React, { useMemo } from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Box, Typography } from "@mui/material";

import { useNasabah } from "../../../hooks/dashboard/useNasabah";

ChartJS.register(ArcElement, Tooltip, Legend);

const DepositDoughnutChart = () => {
  const { data: nasabahData, isLoading } = useNasabah();

  
  const { contactedDone, contactedYet } = useMemo(() => {
    if (!Array.isArray(nasabahData)) {
      return { contactedDone: 0, contactedYet: 0 };
    }

    let done = 0;
    let yet = 0;

    nasabahData.forEach((item) => {
      if (item.contacted === "done") {
        done += 1;
      } else {
        // termasuk "yet" atau null
        yet += 1;
      }
    });

    return {
      contactedDone: done,
      contactedYet: yet,
    };
  }, [nasabahData]);

  // Data Chart
  const chartData = {
    labels: ["Done Contacted", "Not Yet Contacted"],
    datasets: [
      {
        data: [contactedDone, contactedYet],
        backgroundColor: [
          "#36c9e1", // purple
          "#089df3", // pink
        ],
        hoverBackgroundColor: [
          "rgba(16, 185, 129, 1)",
          "rgba(148, 163, 184, 1)",
        ],
        borderColor: "#161c32",
        borderWidth: 4,
      },
    ],
  };

  // OPTIONS
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: "#fff",
          font: { size: 13 },
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: "#2a2a44",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#555",
        borderWidth: 1,
        callbacks: {
          label: (context) => {
            const label = context.label || "";
            const value = context.parsed || 0;
            return `${label}: ${value} nasabah`;
          },
        },
      },
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: 250,
        padding: 3,
        backgroundColor: "#161c32",
        borderRadius: 2,
        color: "#fff",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography
        variant="h6"
        sx={{ fontWeight: "bold" }}
      >
        Status Contacted Nasabah
      </Typography>

      {isLoading ? (
        <Box
          sx={{
            flex: 1,
            display: "flex",
            // alignItems: "center",
            // justifyContent: "center",
            color: "#ccc",
          }}
        >
          Loading data...
        </Box>
      ) : (
        <Box width={250} height={250} sx={{ flex: 1 }}>
          <Doughnut data={chartData} options={chartOptions} />
        </Box>
      )}
    </Box>
  );
};

export default DepositDoughnutChart;
