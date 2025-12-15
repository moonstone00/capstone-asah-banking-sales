import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/ConstantRoute";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="..\src\img\LogoSDTS.png"
            alt="SDTS Logo"
            className="h-15 w-auto"
          />
        </div>

        <Button
          variant="contained"
          onClick={() => navigate(ROUTES.auth.login)}
          sx={{
            background: "#5B7CFA",
            borderRadius: "10px",
            px: 3,
            "&:hover": { background: "#4a6cf7" },
          }}
        >
          Login
        </Button>
      </div>
    </header>
  );
}
