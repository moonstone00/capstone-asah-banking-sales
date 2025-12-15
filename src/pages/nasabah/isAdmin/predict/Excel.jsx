import { useState } from "react";
import Card from "../../components/Card";
import useUploadExcelNasabah from "../../../../hooks/nasabah/admin/useUploadExcelNasabah";
import { AlertTriangle, CheckCircle, Upload } from "lucide-react";

export default function Excel() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [userNip, setUserNip] = useState("");
  const [uploadStatus, setUploadStatus] = useState("idle");

  const { uploadExcelNasabah, isPending } = useUploadExcelNasabah();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith(".csv")) {
      alert("Format harus CSV");
      return;
    }

    setSelectedFile(file);
  };

  const handleFileUpload = async () => {
    if (!selectedFile) return;
    if (!userNip.trim()) {
      alert("NIP wajib diisi");
      return;
    }

    try {
      setUploadStatus("loading");

      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("user_nip", userNip);

      await uploadExcelNasabah(formData);

      setUploadStatus("success");
      setSelectedFile(null);
      setUserNip("");
    } catch (error) {
      console.error(error);
      setUploadStatus("error");
    }
  };

  return (
    <Card title="Unggah Data dari CSV">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Unggah file CSV dan masukkan NIP petugas.
      </p>

      {/* ⭐ Input user NIP */}
      <div className="mb-4">
        <label className="block mb-1 text-sm font-medium text-[#f1f1f1]">User NIP</label>
        <input
          type="text"
          value={userNip}
          onChange={(e) => setUserNip(e.target.value)}
          placeholder="Misal: SL43254"
          className="w-full px-3 py-2 border rounded-md dark:border-gray-600"
        />
      </div>

      {/* Upload File */}
      <div className="flex items-center justify-center w-full mb-6">
        <label
          htmlFor="csv-file"
          className={`flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer transition duration-300 
            ${
              selectedFile
                ? "border-green-500 bg-green-50/10"
                : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#1a1f30]"
            }`}
        >
          <Upload className="w-8 h-8 mb-3 text-blue-500" />

          <p className="text-sm text-[#f1f1f1]">Tambahkan file CSV di sini</p>

          <input
            id="csv-file"
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>

      {selectedFile && (
        <div className="mb-4 p-3 bg-blue-100 rounded-lg">
          File terpilih: <b>{selectedFile.name}</b>
        </div>
      )}

      <button
        onClick={handleFileUpload}
        disabled={!selectedFile || isPending}
        className="
            w-full
            bg-blue-600 hover:bg-blue-700
            text-white
            py-2 rounded-lg
            transition-colors
          "
      >
        {isPending ? "Memproses..." : "Unggah CSV"}
      </button>

      {uploadStatus === "success" && (
        <div className="mt-4 p-3 bg-green-100 rounded-lg flex items-center">
          <CheckCircle className="mr-2" /> Berhasil memproses file!
        </div>
      )}

      {uploadStatus === "error" && (
        <div className="mt-4 p-3 bg-red-100 rounded-lg flex items-center">
          <AlertTriangle className="mr-2" /> Gagal mengunggah file.
        </div>
      )}
    </Card>
  );
}
