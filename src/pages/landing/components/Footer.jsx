import { Typography } from "@mui/material";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <Typography variant="body2" sx={{ color: "#64748b" }}>
          © {new Date().getFullYear()} SDTS – Smart Deposit Targeting System
        </Typography>

        <Typography variant="body2" sx={{ color: "#64748b" }}>
          Internal Banking Application
        </Typography>
      </div>
    </footer>
  );
}
