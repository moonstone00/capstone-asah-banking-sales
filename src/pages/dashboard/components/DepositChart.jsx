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
import { useChartYear } from "../../../hooks/dashboard/useChartYear";

const DepositChart = () => {
  const defaultYear = new Date().getFullYear().toString();
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const role =
    localStorage.getItem("role") ||
    localStorage.getItem("user") ||
    "sales";

  const isAdmin = role === "admin";

  const { data: nasabahData, isLoading } = useChartYear(selectedYear);

  // Transform bulanan
  const chartData = useMemo(() => {
    if (!Array.isArray(nasabahData)) return [];

    // Inisialisasi Jan–Des
    const monthly = Array.from({ length: 12 }, (_, i) => ({
      name: dayjs().month(i).format("MMM"),
      ambil: 0,
      tidakAmbil: 0,
    }));

    nasabahData.forEach((item) => {
      // ADMIN → created_at | SALES → date_contact
      const dateSource = isAdmin
        ? item.created_at
        : item.date_contact;

      if (!dateSource) return;

      const monthIndex = dayjs(dateSource).month(); // 0–11
      if (monthIndex < 0 || monthIndex > 11) return;

      if (item.prediksi_result === "yes") {
        monthly[monthIndex].ambil += 1;
      } else if (item.prediksi_result === "no") {
        monthly[monthIndex].tidakAmbil += 1;
      }
    });

    return monthly;
  }, [nasabahData, isAdmin]);

  // Style DatePicker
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

  return (
    <Box
      sx={{
        width: "100%",
        height: 530,
        padding: 3,
        backgroundColor: "#161c32",
        borderRadius: 2,
        color: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 3,
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Year Alerts ({selectedYear})
        </Typography>

        <Box sx={{ width: 160 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              views={["year"]}
              label="Pilih Tahun"
              value={dayjs(selectedYear, "YYYY")}
              onChange={(newValue) => {
                setSelectedYear(
                  newValue ? newValue.year().toString() : defaultYear
                );
              }}
              slotProps={{
                textField: {
                  size: "small",
                  fullWidth: true,
                  sx: textFieldSx,
                },
              }}
              
            />
          </LocalizationProvider>
        </Box>
      </Box>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="name" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e2440",
              border: "1px solid #555",
              color: "#fff",
            }}
          />
          <Legend />

          <Line
            type="monotone"
            dataKey="ambil"
            name="Mengambil Deposito"
            stroke="#36c9e1"
            strokeWidth={2}
            dot={false}
          />

          {/* NO = MERAH */}
          <Line
            type="monotone"
            dataKey="tidakAmbil"
            name="Tidak Mengambil Deposito"
            stroke="#089df3"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default DepositChart;
