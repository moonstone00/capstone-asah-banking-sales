import { Typography } from "@mui/material";
import { TrendingUp, Brain, ShieldCheck } from "lucide-react";

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <Typography
          variant="h4"
          align="center"
          sx={{ fontWeight: 800, mb: 2 }}
        >
          Fitur Utama SDTS
        </Typography>

        <Typography
          align="center"
          sx={{ color: "#64748b", mb: 10 }}
        >
          Dirancang khusus untuk kebutuhan penjualan produk deposito
        </Typography>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<TrendingUp size={36} />}
            title="Prioritas Nasabah"
            desc="Membantu sales memfokuskan upaya pada nasabah dengan peluang konversi tertinggi."
          />
          <FeatureCard
            icon={<Brain size={36} />}
            title="Analisis Prediktif"
            desc="Menggunakan pendekatan analitik untuk memprediksi minat deposito berdasarkan data."
          />
          <FeatureCard
            icon={<ShieldCheck size={36} />}
            title="Aman & Terkontrol"
            desc="Sistem internal dengan kontrol akses dan keamanan data perbankan."
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="text-[#5B7CFA] mb-4">{icon}</div>
      <Typography sx={{ fontWeight: 700, mb: 1 }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: "#64748b" }}>
        {desc}
      </Typography>
    </div>
  );
}
