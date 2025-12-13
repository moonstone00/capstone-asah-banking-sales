import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordCard({ onUpdate }) {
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

    const payload = {
      currentPassword,
      newPassword,
      confirmPassword
    };

    if (onUpdate) onUpdate(payload);
  };

  const inputClass =
    "w-full h-9 px-3 pr-10 bg-slate-950/60 border border-slate-700 rounded text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50";

  const iconBtn =
    "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer";

  return (
    <div className="w-full">
      <h3 className="mb-3 text-sm text-slate-300">Password</h3>

      <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800">

        <label className="block text-xs text-slate-400 mb-2">Current Password</label>
        <div className="relative mb-4">
          <input
            type={showCurrent ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className={inputClass}
          />
          <span onClick={() => setShowCurrent(!showCurrent)} className={iconBtn}>
            {showCurrent ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>

        <label className="block text-xs text-slate-400 mb-2">New Password</label>
        <div className="relative mb-4">
          <input
            type={showNew ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={inputClass}
          />
          <span onClick={() => setShowNew(!showNew)} className={iconBtn}>
            {showNew ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>

        <label className="block text-xs text-slate-400 mb-2">Confirm Password</label>
        <div className="relative mb-2">
          <input
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={inputClass}
          />
          <span onClick={() => setShowConfirm(!showConfirm)} className={iconBtn}>
            {showConfirm ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </div>

      </div>

      <div className="flex justify-center mt-4">
        <button
          onClick={handleUpdate}
          className="px-6 py-2 bg-slate-800 text-slate-200 rounded-xl border border-slate-700 hover:bg-slate-700"
        >
          Button
        </button>
      </div>
    </div>
  );
}
