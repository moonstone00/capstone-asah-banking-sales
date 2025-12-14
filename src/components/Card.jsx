import { useNavigate } from "react-router-dom";

export default function Card({ color, text, value, to }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(to)}
      className={`relative w-62 h-36 ${color} rounded-xl overflow-hidden p-3 cursor-pointer hover:scale-[1.02] transition`}
    >
      <div className="absolute -left-16 w-36 h-36 bg-white/10 rounded-full" />
      <div className="absolute -right-10 -bottom-6 w-20 h-20 bg-white/10 rounded-full" />
      <div className="absolute -right-1 bottom-10 w-8 h-8 bg-white/10 rounded-full" />

      <div className="relative flex flex-col h-full justify-between">
        <div>
          <p className="text-[#f1f1f1] font-bold">{text}:</p>
          <h3 className="text-white text-3xl font-extrabold mt-2">{value}</h3>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation(); // ⛔ supaya gak double click
            navigate(to);
          }}
          className="self-start text-sm text-white/90 hover:text-white cursor-pointer"
        >
          See details →
        </button>
      </div>
    </div>
  );
}
