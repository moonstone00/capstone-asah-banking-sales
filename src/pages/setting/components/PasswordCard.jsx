import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordCard({ onUpdate, loading = false }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleUpdate = () => {
    if (newPassword && newPassword !== confirmPassword) {
      alert("New password and confirm password must match");
      return;
    }
    const payload = { currentPassword, newPassword, confirmPassword };
    if (onUpdate) onUpdate(payload);
  };

  return (
    <div className="w-full">
      <h3 className="mb-3 text-sm text-slate-300">Password</h3>

      <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800">
        <div className="relative rounded border border-slate-700 bg-slate-900/80 mb-6 pt-3">
          <input
            id="currentPassword"
            type={showCurrent ? "text" : "password"}
            placeholder=" "
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="peer w-full h-10 px-3 pr-10 bg-transparent text-slate-100 placeholder-transparent focus:outline-none"
          />
          <label
            htmlFor="currentPassword"
            className={
              "absolute left-3 transition-all duration-150 px-1 pointer-events-none " +
              "top-0 -translate-y-1/2 text-xs text-slate-400 bg-slate-900/80 " +
              "peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:bg " +
              "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[#0077b6] peer-focus:text-xs"
            }
          >
            Current Password
          </label>
          <span 
            onClick={() => setShowCurrent(!showCurrent)} 
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            {showCurrent ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>

        <div className="relative rounded border border-slate-700 bg-slate-900/80 mb-6 pt-3">
          <input
            id="newPassword"
            type={showNew ? "text" : "password"}
            placeholder=" "
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="peer w-full h-10 px-3 pr-10 bg-transparent text-slate-100 placeholder-transparent focus:outline-none"
          />
          <label
            htmlFor="newPassword"
            className={
              "absolute left-3 transition-all duration-150 px-1 pointer-events-none " +
              "top-0 -translate-y-1/2 text-xs text-slate-400 bg-slate-900/80 " +
              "peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:bg " +
              "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[#0077b6] peer-focus:text-xs"
            }
          >
            New Password
          </label>
          <span 
            onClick={() => setShowNew(!showNew)} 
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            {showNew ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>

        <div className="relative rounded border border-slate-700 bg-slate-900/80 mb-2 pt-3">
          <input
            id="confirmPassword"
            type={showConfirm ? "text" : "password"}
            placeholder=" "
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="peer w-full h-10 px-3 pr-10 bg-transparent text-slate-100 placeholder-transparent focus:outline-none"
          />
          <label
            htmlFor="confirmPassword"
            className={
              "absolute left-3 transition-all duration-150 px-1 pointer-events-none " +
              "top-0 -translate-y-1/2 text-xs text-slate-400 bg-slate-900/80 " +
              "peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:bg " +
              "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[#0077b6] peer-focus:text-xs"
            }
          >
            Confirm Password
          </label>
          <span 
            onClick={() => setShowConfirm(!showConfirm)} 
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            {showConfirm ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>
      </div>

      <div className="flex justify-center mt-4">
        <button
          onClick={handleUpdate}
          disabled={loading}
          className="
            px-8 py-2.5
            rounded-xl
            bg-gradient-to-r from-cyan-500 to-blue-600
            text-white font-medium
            hover:opacity-90
            disabled:opacity-60
            shadow-lg shadow-cyan-500/20
          "
        >
          {loading ? "Saving..." : "Update Password"}
        </button>
      </div>
    </div>
  );
}
