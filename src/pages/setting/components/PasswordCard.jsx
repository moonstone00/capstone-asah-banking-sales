// src/components/PasswordCard.jsx
import React, { useState } from "react";

export default function PasswordCard({ onUpdate }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleUpdate = () => {
    if (newPassword && newPassword !== confirmPassword) {
      alert("New password and confirm password must match");
      return;
    }
    const payload = { currentPassword, newPassword };
    console.log("Update password:", payload);
    if (onUpdate) onUpdate(payload);
  };

  return (
    <div className="w-full">
      <h3 className="mb-3 text-sm text-slate-300">Password</h3>

      <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800">
        <label className="block text-xs text-slate-400 mb-2">Current Password</label>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full mb-4 h-9 px-3 bg-slate-950/60 border border-slate-700 rounded text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        />

        <label className="block text-xs text-slate-400 mb-2">New Password</label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full mb-4 h-9 px-3 bg-slate-950/60 border border-slate-700 rounded text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        />

        <label className="block text-xs text-slate-400 mb-2">Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full mb-2 h-9 px-3 bg-slate-950/60 border border-slate-700 rounded text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        />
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
