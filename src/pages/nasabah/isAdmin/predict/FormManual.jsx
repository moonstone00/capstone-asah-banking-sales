// src/components/FormManual.jsx
import React, { useState } from "react";
import Card from "../../components/Card.jsx";
import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert,
  createTheme,
} from "@mui/material";
import { Database } from "lucide-react";
import {useAddNasabahFormInput} from "../../../../hooks/nasabah/admin/useAddNasabahFormInput.js";
import { color } from "framer-motion";

// sekarang saya sudah bisa memprediksi data dan itu hasil prediksi_result disimpan dalam database, tetapi sekarang kan masukinnya itu manual atau lewat form secara satu persatu, nah saya ingin saya bisa langsung input file exel dimana file tersebut kolomnya sudah sesuai dengan yang ada di database, saya membuat itu agar tidak perlu input manual secara satu per satu. Saya sudah membuatkan page nya yaitu Excel.jsx tetapi saya juga ingin menggunakan tanstack dan nanti logika tanstack disimpan di hook->admin->excel.js.

// saya ingin pada backend di js nya itu buat contorller baru aja namanya uploadExcelNasabah yang fungsinya untuk menerima file excel, lalu nanti di parse menggunakan library xlsx, lalu di loop setiap barisnya untuk dimasukkan ke database. saya ingin kamu buatkan controller tersebut dengan menggunakan async await dan try catch serta validasi file excel nya. lalu saya juga ingin kamu buatkan route baru di routes/nasabah.js dengan endpoint /upload-excel yang methodnya post dan menggunakan controller uploadExcelNasabah. lalu saya juga ingin kamu buatkan hook baru di hooks/nasabah/admin/useUploadExcelNasabah.js yang isinya function uploadExcelNasabah(file) yang mengirim file excel ke endpoint /upload-excel menggunakan form-data. lalu terakhir saya ingin kamu buatkan logic di page Excel.jsx untuk menghandle upload file excel menggunakan hook useUploadExcelNasabah.js tersebut. tolong buatkan semuanya ya mulai dari controller, route, hook, dan logic di page Excel.jsx. terima kasih

const MARITAL = ["single", "married", "divorced"];
const YESNO = ["yes", "no"];
const CONTACT = ["cellular", "telephone"];
const MONTHS = ["jan","feb","mar","apr","mei","jun","jul","aug","sep","oct","nov","dec"];
const DAYS = ["mon","tue","wed","thu","fri"];
const POUTCOME = ["success","failure","nonexistent"];

const initialState = {
  age: "",
  job: "",
  marital: "",
  education: "",
  has_default: "",
  housing: "",
  loan: "",
  contact: "",
  month: "",
  day_of_week: "",
  duration: "",
  campaign: "",
  pdays: "",
  previous: "",
  poutcome: "",
  cons_price_idx: "",
  cons_conf_idx: "",
  euribor3m: "",
  customer_name: "",
  contact_info: "",
  user_nip: "",
};

export default function FormManual() {
  const [form, setForm] = useState(initialState);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarErr, setSnackbarErr] = useState(null);

  const { addNasabah, isLoading, isError, error } = useAddNasabahFormInput();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const validate = () => {
    // Required checks for all fields
    const requiredFields = [
      "age","job","marital","education","has_default","housing","loan",
      "contact","month","day_of_week","duration","campaign","pdays","previous","poutcome", "cons_price_idx", "cons_conf_idx", "euribor3m", "customer_name", "contact_info", "user_nip"
    ];
    for (let f of requiredFields) {
      if (form[f] === "" || form[f] === null) {
        setSnackbarErr(`Field ${f} wajib diisi`);
        return false;
      }
    }
    // Integer checks
    const intFields = ["age","duration","campaign","pdays","previous"];
    for (let f of intFields) {
      if (Number.isNaN(Number(form[f]))) {
        setSnackbarErr(`${f} harus berupa angka`);
        return false;
      }
    }
    // enums validity (extra safety)
    if (!MARITAL.includes(form.marital)) { setSnackbarErr("Nilai marital tidak valid"); return false; }
    if (!YESNO.includes(form.has_default)) { setSnackbarErr("Nilai has_default tidak valid"); return false; }
    if (!YESNO.includes(form.housing)) { setSnackbarErr("Nilai housing tidak valid"); return false; }
    if (!YESNO.includes(form.loan)) { setSnackbarErr("Nilai loan tidak valid"); return false; }
    if (!CONTACT.includes(form.contact)) { setSnackbarErr("Nilai contact tidak valid"); return false; }
    if (!MONTHS.includes(form.month)) { setSnackbarErr("Nilai month tidak valid"); return false; }
    if (!DAYS.includes(form.day_of_week)) { setSnackbarErr("Nilai day_of_week tidak valid"); return false; }
    if (!POUTCOME.includes(form.poutcome)) { setSnackbarErr("Nilai poutcome tidak valid"); return false; }

    setSnackbarErr(null);
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      setSnackbarOpen(true);
      return;
    }

    const floatFields = ["cons_price_idx", "cons_conf_idx", "euribor3m"];
    for (let f of floatFields) {
      if (Number.isNaN(Number(form[f]))) {
        setSnackbarErr(`${f} harus berupa angka (boleh desimal)`);
        return false;
      }
    }

    // convert numeric fields to numbers
    const payload = {
      age: Number(form.age),
      job: form.job,
      marital: form.marital,
      education: form.education,
      has_default: form.has_default,
      housing: form.housing,
      loan: form.loan,
      contact: form.contact,
      month: form.month,
      day_of_week: form.day_of_week,
      duration: Number(form.duration),
      campaign: Number(form.campaign),
      pdays: Number(form.pdays),
      previous: Number(form.previous),
      poutcome: form.poutcome,
      cons_price_idx: Number(form.cons_price_idx),
      cons_conf_idx: Number(form.cons_conf_idx),
      euribor3m: Number(form.euribor3m),
      customer_name: form.customer_name,
      contact_info: form.contact_info,
      user_nip: form.user_nip,
    };

    addNasabah(payload, {
      onSuccess: () => {
        setSnackbarErr(null);
        setSnackbarOpen(true);
        setForm(initialState);
      },
      onError: (err) => {
        const msg = err?.response?.data?.message || err?.message || "Gagal menambah nasabah";
        setSnackbarErr(msg);
        setSnackbarOpen(true);
      },
    });
  };

const inputTextStyle = {
  "& .MuiInputLabel-root": {
    color: "#64748b", // abu-abu lembut
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#475569", // sedikit lebih gelap saat focus
  },
  "& .MuiOutlinedInput-input": {
    color: "#64748b", // teks input abu-abu
  },
  "& .MuiOutlinedInput-input::placeholder": {
    color: "#94a3b8", // placeholder lebih pudar
    opacity: 1,
  },
};


  return (
    <Card title="Input Data Manual">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="w-full md:w-52 grid grid-cols-1">
          <TextField
            label="Sales NIP"
            name="user_nip"
            value={form.user_nip}
            onChange={handleChange}
            type="text"
            required
            variant="outlined"
            sx={inputTextStyle}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Customer Name"
            name="customer_name"
            value={form.customer_name}
            onChange={handleChange}
            type="text"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
          <TextField
            label="Contact Info"
            name="contact_info"
            value={form.contact_info}
            onChange={handleChange}
            type="text"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
          <TextField
            label="Age"
            name="age"
            value={form.age}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
          <TextField
            label="Job"
            name="job"
            value={form.job}
            onChange={handleChange}
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="marital-label">Marital</InputLabel>
            <Select
              labelId="marital-label"
              label="Marital"
              name="marital"
              value={form.marital}
              onChange={handleChange}
              required
            >
              {MARITAL.map((m) => <MenuItem key={m} value={m}>{m}</MenuItem>)}
            </Select>
          </FormControl>

          <TextField
            label="Education"
            name="education"
            value={form.education}
            onChange={handleChange}
            required
            fullWidth
            variant="outlined"
            color={color.palette}
            sx={inputTextStyle}
          />
          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="has-default-label">Has Default</InputLabel>
            <Select
              labelId="has-default-label"
              label="Has Default"
              name="has_default"
              value={form.has_default}
              onChange={handleChange}
              required
            >
              {YESNO.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="housing-label">Housing</InputLabel>
            <Select
              labelId="housing-label"
              label="Housing"
              name="housing"
              value={form.housing}
              onChange={handleChange}
              required
            >
              {YESNO.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="loan-label" >Loan</InputLabel>
            <Select
              labelId="loan-label"
              label="Loan"
              name="loan"
              value={form.loan}
              onChange={handleChange}
              required
            >
              {YESNO.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="contact-label">Contact</InputLabel>
            <Select
              labelId="contact-label"
              label="Contact"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              required
            >
              {CONTACT.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="month-label">Month</InputLabel>
            <Select
              labelId="month-label"
              label="Month"
              name="month"
              value={form.month}
              onChange={handleChange}
              required
            >
              {MONTHS.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="day-label">Day of Week</InputLabel>
            <Select
              labelId="day-label"
              label="Day of Week"
              name="day_of_week"
              value={form.day_of_week}
              onChange={handleChange}
              required
            >
              {DAYS.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </Select>
          </FormControl>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Duration"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
          <TextField
            label="Campaign"
            name="campaign"
            value={form.campaign}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
          <TextField
            label="Pdays"
            name="pdays"
            value={form.pdays}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Previous"
            name="previous"
            value={form.previous}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />

          <FormControl fullWidth sx={inputTextStyle}>
            <InputLabel id="poutcome-label">Poutcome</InputLabel>
            <Select
              labelId="poutcome-label"
              label="Poutcome"
              name="poutcome"
              value={form.poutcome}
              onChange={handleChange}
              required
            >
              {POUTCOME.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </Select>
          </FormControl>

        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label="Cons Price Index"
            name="cons_price_idx"
            value={form.cons_price_idx}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />

          <TextField
            label="Cons Confidence Index"
            name="cons_conf_idx"
            value={form.cons_conf_idx}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />

          <TextField
            label="Euribor 3M"
            name="euribor3m"
            value={form.euribor3m}
            onChange={handleChange}
            type="number"
            required
            fullWidth
            variant="outlined"
            sx={inputTextStyle}
          />
        </div>

        <div className="mt-12">
          <Button
            type="submit"
            variant="contained"
            startIcon={<Database />}
            disabled={isLoading}
          >
            {isLoading ? "Menyimpan..." : "Customer Data Prediction"}
          </Button>
        </div>
      </form>

      {/* Snackbars */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        {snackbarErr ? (
          <Alert severity="error" onClose={() => setSnackbarOpen(false)} sx={{ width: "100%" }}>
            {snackbarErr || (isError ? error?.message : "Error")}
          </Alert>
        ) : (
          <Alert severity="success" onClose={() => setSnackbarOpen(false)} sx={{ width: "100%" }}>
            Data nasabah berhasil dibuat
          </Alert>
        )}
      </Snackbar>
    </Card>
  );
}
