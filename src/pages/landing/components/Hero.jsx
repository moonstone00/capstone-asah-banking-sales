import { Button, Typography } from "@mui/material";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/ConstantRoute";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-br from-[#eaf0ff] to-white">
      <div className="max-w-7xl mx-auto px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, color: "#0f172a", mb: 2 }}
          >
            Smart Deposit
            <br />
            Targeting System
          </Typography>

          <Typography
            variant="body1"
            sx={{ color: "#475569", mb: 4, maxWidth: 520 }}
          >
            Sistem pendukung keputusan berbasis data untuk membantu
            tim sales perbankan mengidentifikasi dan memprioritaskan
            nasabah dengan potensi deposito tertinggi.
          </Typography>

          <div className="flex gap-4">
            <Button
              variant="contained"
              endIcon={<ArrowRight />}
              onClick={() => navigate(ROUTES.auth.login)}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: "12px",
                background: "#5B7CFA",
                boxShadow: "0 12px 30px rgba(91,124,250,0.35)",
                "&:hover": { background: "#4a6cf7" },
              }}
            >
              Masuk ke Sistem
            </Button>

          </div>
        </div>

        {/* Right */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200" >
          <img
            src="..\src\img\shutterstock_2504958471-1000x414.jpg"
            alt="SDTS"
            className="mx-auto h-50"
          />
          <Typography
            align="center"
            sx={{ mt: 4, color: "#475569" }}
          >
            Sistem internal perbankan untuk analisis
            dan prediksi minat deposito nasabah
          </Typography>
        </div>
      </div>
    </section>
  );
}
