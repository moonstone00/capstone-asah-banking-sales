// src/components/ProfileCard.jsx
import React, { useState } from "react";

export default function ProfileCard({ onSave }) {
  const [fullname, setFullname] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSave = () => {
    const payload = { fullname, name, email };
    console.log("Save profile:", payload);
    if (onSave) onSave(payload);
  };

  return (
    <div className="w-full">
      <h3 className="mb-3 text-sm text-slate-300">Profile</h3>

      <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800">
        <label className="block text-xs text-slate-400 mb-2">Fullname</label>
        <input
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          className="w-full mb-4 h-9 px-3 bg-slate-950/60 border border-slate-700 rounded text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        />

        <label className="block text-xs text-slate-400 mb-2">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 h-9 px-3 bg-slate-950/60 border border-slate-700 rounded text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        />

        <label className="block text-xs text-slate-400 mb-2">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-2 h-9 px-3 bg-slate-950/60 border border-slate-700 rounded text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        />
      </div>

      <div className="flex justify-center mt-4">
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-slate-800 text-slate-200 rounded-xl border border-slate-700 hover:bg-slate-700"
        >
          Button
        </button>
      </div>
    </div>
  );
}
