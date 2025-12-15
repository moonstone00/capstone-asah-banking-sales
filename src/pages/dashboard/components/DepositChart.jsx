import React, { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { Box, Typography } from "@mui/material";

const generateData = (year) => {
  const monthlyData = [
    { name: "Jan", ambil: 35, tidakAmbil: 20 },
    { name: "Feb", ambil: 42, tidakAmbil: 30 },
    { name: "Mar", ambil: 38, tidakAmbil: 32 },
    { name: "Apr", ambil: 50, tidakAmbil: 45 },
    { name: "Mei", ambil: 65, tidakAmbil: 55 },
    { name: "Jun", ambil: 48, tidakAmbil: 40 },
    { name: "Jul", ambil: 55, tidakAmbil: 45 },
    { name: "Agu", ambil: 60, tidakAmbil: 50 },
    { name: "Sep", ambil: 52, tidakAmbil: 44 },
    { name: "Okt", ambil: 45, tidakAmbil: 38 },
    { name: "Nov", ambil: 58, tidakAmbil: 48 },
    { name: "Des", ambil: 62, tidakAmbil: 52 },
  ];
  return monthlyData.map((item) => ({ ...item, year }));
};

const DepositChart = () => {
  const defaultYear = new Date().getFullYear().toString();
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const data = useMemo(() => generateData(selectedYear), [selectedYear]);

  return (
    <Box
      sx={{
        width: "100%",
        height: 460,
        p: 3,
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 10px 25px rgba(0,0,0,0.04)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Nasabah Deposito ({selectedYear})
        </Typography>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            views={["year"]}
            label="Tahun"
            value={dayjs(selectedYear, "YYYY")}
            onChange={(newValue) => {
              if (newValue) setSelectedYear(newValue.year().toString());
            }}
            slotProps={{
              textField: { size: "small" },
            }}
          />
        </LocalizationProvider>
      </Box>

      <Typography
        variant="body2"
        sx={{ color: "#64748b", mb: 3 }}
      >
        Perbandingan nasabah yang mengambil dan tidak mengambil deposito per bulan
      </Typography>

      {/* Grafik TIDAK DIUBAH */}
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" stroke="#64748b" />
          <YAxis stroke="#64748b" domain={[0, 90]} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="ambil"
            name="Mengambil Deposito"
            stroke="#66b2ff"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="tidakAmbil"
            name="Tidak Mengambil Deposito"
            stroke="#ff99cc"
            strokeDasharray="5 5"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default DepositChart;
