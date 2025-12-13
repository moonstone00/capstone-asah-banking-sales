import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Box, Typography } from '@mui/material';

ChartJS.register(ArcElement, Tooltip, Legend);

const dataDeposito = {
  mengambil: 60,
  tidakMengambil: 40, 
};

const DepositDoughnutChart = () => {
  const chartData = {
    labels: ['Mengambil Deposito', 'Tidak Mengambil Deposito'],
    datasets: [
      {
        data: [dataDeposito.mengambil, dataDeposito.tidakMengambil],
        backgroundColor: [
          '#00BFFF',
          '#6A5ACD',
        ],
        hoverBackgroundColor: [
          '#009ACD', 
          '#483D8B',
        ],
        borderColor: '#1e1e30',
        borderWidth: 5, 
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%', 

    plugins: {
      legend: {
        position: 'right', 
        labels: {
          color: '#fff', 
          font: {
            size: 14,
          },
          usePointStyle: true, 
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: '#2a2a44', 
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#555',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            let label = context.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed !== null) {
              label += context.parsed + '%'; 
            }
            return label;
          }
        }
      },
    },
  };

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 500, 
        padding: 3,
        backgroundColor: '#161c32', 
        borderRadius: 2,
        color: '#fff', 
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Typography variant="h5" component="div" sx={{ color: '#fff', fontWeight: 'bold', marginBottom: 2 }}>
        Deposito Nasabah
      </Typography>
      <Box sx={{ width: '100%', height: '80%' }}>
        <Doughnut data={chartData} options={chartOptions} />
      </Box>
    </Box>
  );
};

export default DepositDoughnutChart;
