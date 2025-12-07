import React, { useState } from 'react';
import { FileText, Database} from 'lucide-react';
import FormManual from './FormManual';
import Excel from './Excel';
import { createTheme, ThemeProvider } from '@mui/material';

const whiteTextFieldTheme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#bbdefb",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#bbdefb",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#bbdefb",
          },
          "& .MuiInputBase-input": {
            color: "#bbdefb",
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#bbdefb",
          "&.Mui-focused": {
            color: "#bbdefb",
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        icon: {
          color: "#ffffff",
        },
      },
    },
  },
});

const FormInput = () => {
  return (
    <ThemeProvider theme={whiteTextFieldTheme}>
      <FormManual />
    </ThemeProvider>
  )
};

const FileInput = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || file.type === 'application/vnd.ms-excel')) {
      setSelectedFile(file);
      setUploadStatus(null);
    } else {
      setSelectedFile(null);
      setUploadStatus('error');
      alert('Pilih file Excel (.xlsx atau .xls) yang valid.');
    }
  };

  const handleFileUpload = async () => {
    if (!selectedFile) {
      alert('Pilih file Excel terlebih dahulu.');
      return;
    }

    setUploadStatus('loading');
    console.log('Mengunggah file:', selectedFile.name);

    await new Promise(resolve => setTimeout(resolve, 2000));

    setUploadStatus('success');
    setSelectedFile(null);
  };

  return (
    <Excel selectedFile={selectedFile} setSelectedFile={setSelectedFile} uploadStatus={uploadStatus} handleFileChange={handleFileChange} handleFileUpload={handleFileUpload} />
  );
};

// Komponen Utama
export default function PredictData() {
  const [activeTab, setActiveTab] = useState('form');

  const tabs = [
    { id: 'form', label: 'Input Form Manual', icon: Database, content: <FormInput /> },
    { id: 'file', label: 'Unggah File Excel', icon: FileText, content: <FileInput /> },
  ];

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Tambah Data Nasabah Baru</h1>
      
      {/* Tab/Slide Navigation */}
      <div className="flex justify-start mb-8 border-b-2 border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-3 text-lg font-medium transition-all duration-300 focus:outline-none 
                ${isActive
                  ? 'text-blue-600 dark:text-blue-400 border-b-4 border-blue-600 dark:border-blue-400'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 border-b-4 border-transparent'
                }`}
            >
              <tab.icon className="w-5 h-5 mr-2" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {tabs.find(tab => tab.id === activeTab).content}
      </div>
    </div>
  );
}
