import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Box, Typography } from '@mui/material';

const generateData = (year) => {
  const monthlyData = [
    { name: 'Jan', ambil: 35, tidakAmbil: 20 },
    { name: 'Feb', ambil: 42, tidakAmbil: 30 },
    { name: 'Mar', ambil: 38, tidakAmbil: 32 },
    { name: 'Apr', ambil: 50, tidakAmbil: 45 },
    { name: 'Mei', ambil: 65, tidakAmbil: 55 },
    { name: 'Jun', ambil: 48, tidakAmbil: 40 },
    { name: 'Jul', ambil: 55, tidakAmbil: 45 },
    { name: 'Agu', ambil: 60, tidakAmbil: 50 },
    { name: 'Sep', ambil: 52, tidakAmbil: 44 },
    { name: 'Okt', ambil: 45, tidakAmbil: 38 },
    { name: 'Nov', ambil: 58, tidakAmbil: 48 },
    { name: 'Des', ambil: 62, tidakAmbil: 52 },
  ];
  return monthlyData.map((item) => ({
    ...item,
    year,
  }));
};

const DepositChart = () => {
  const defaultYear = new Date().getFullYear().toString();
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const data = useMemo(() => generateData(selectedYear), [selectedYear]);

  const textFieldSx = {
   
    '& .MuiInputBase-root': {
      color: '#fff', // Warna teks input putih
      borderColor: '#555', // Warna border
      '&:hover fieldset': {
        borderColor: '#888',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#fff',
      },
    },
    '& .MuiInputLabel-root': {
        color: '#fff',
    },
    '& .MuiSvgIcon-root': {
        color: '#fff', // Ikon kalender putih
    },
  };

  return (
    <Box
      sx={{
        width: '100%',
        height: 450,
        padding: 3,
        backgroundColor: '#161c32', // Background gelap
        borderRadius: 2,
        color: '#fff', // Warna teks default putih
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
      }}
    >
      {/* Header dan Date Picker */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 3,
        }}
      >
        <Typography variant="h5" component="div" sx={{ color: '#fff', fontWeight: 'bold' }}>
          Nasabah Deposito ({selectedYear})
        </Typography>

        {/* Date Picker di Kanan Atas */}
        <Box sx={{ width: 150 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              views={["year"]}
              label="Pilih Tahun"
              value={selectedYear ? dayjs(selectedYear, "YYYY") : null}
              onChange={(newValue) => {
                if (newValue) {
                  setSelectedYear(newValue.year().toString());
                } else {
                  setSelectedYear(defaultYear);
                }
              }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                  sx: textFieldSx,
                  placeholder: defaultYear,
                },
              }}
            />
          </LocalizationProvider>
        </Box>
      </Box>

      {/* --- Bagian Grafik --- */}
      <ResponsiveContainer width="100%" height="85%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 0,
            bottom: 5,
          }}
        >
          {/* Grid seperti di gambar (sedikit transparan) */}
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          
          {/* Sumbu X (Bulan) */}
          <XAxis dataKey="name" stroke="#999" />
          
          {/* Sumbu Y (Jumlah Nasabah) */}
          <YAxis stroke="#999" domain={[0, 90]} /> {/* Domain y-axis sesuai gambar (0 sampai 90) */}
          
          <Tooltip
            contentStyle={{ backgroundColor: '#2a2a44', border: '1px solid #555' }}
          />
          
          <Legend wrapperStyle={{ paddingTop: '10px' }} />

          <Line
            type="monotone"
            dataKey="ambil"
            name="Mengambil Deposito" // Nama untuk legend
            stroke="#66b2ff" // Warna Biru Muda
            strokeWidth={2}
            dot={false} // Hilangkan dot untuk tampilan yang lebih bersih
            activeDot={{ r: 6, fill: '#66b2ff', stroke: '#fff', strokeWidth: 2 }} // Dot aktif saat hover
          />

          <Line
            type="monotone"
            dataKey="tidakAmbil"
            name="Tidak Mengambil Deposito" // Nama untuk legend
            stroke="#ff99cc" // Warna Ungu/Pink
            strokeWidth={2}
            strokeDasharray="5 5" // Garis putus-putus
            dot={false}
            activeDot={{ r: 6, fill: '#ff99cc', stroke: '#fff', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default DepositChart;