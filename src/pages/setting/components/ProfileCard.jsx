import React, { useState } from "react";

export default function ProfileCard({ onUpdate, loading = false }) {
const [fullName, setFullname] = useState("");
const [name, setName] = useState("");
const [email, setEmail] = useState("");

const handleSave = () => {
const payload = { fullname: fullName, name, email };
if (onUpdate) onUpdate(payload);
};

return ( <div className="w-full"> <h3 className="mb-3 text-sm text-slate-300">Profile</h3>

  <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800">
    <div className="relative rounded border border-slate-700 bg-slate-900/80 mb-6 pt-3">
      <input
        id="fullname"
        placeholder=" "                
        value={fullName}
        onChange={(e) => setFullname(e.target.value)}
        className="peer w-full h-10 px-3 bg-transparent text-slate-100 placeholder-transparent focus:outline-none"
      />

      <label
        htmlFor="fullname"
        className={
          "absolute left-3 transition-all duration-150 px-1 pointer-events-none " +
          "top-0 -translate-y-1/2 text-xs text-slate-400 bg-slate-900/80 " +
          "peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:bg " +
          "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[#0077b6] peer-focus:text-xs"}>
        Fullname
      </label>
    </div>

    <div className="relative rounded border border-slate-700 bg-slate-900/80 mb-6 pt-3">
      <input
        id="username"
        placeholder=" "
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="peer w-full h-10 px-3 bg-transparent text-slate-100 placeholder-transparent focus:outline-none"
      />
      <label
        htmlFor="username"
        className={
          "absolute left-3 transition-all duration-150 px-1 pointer-events-none " +
          "top-0 -translate-y-1/2 text-xs text-slate-400 bg-slate-900/80 " +
          "peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:bg " +
          "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[#0077b6] peer-focus:text-xs"
        }
      >
        Username
      </label>
    </div>

    <div className="relative rounded border border-slate-700 bg-slate-900/80 mb-2 pt-3">
      <input
        id="email"
        type="email"
        placeholder=" "
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="peer w-full h-10 px-3 bg-transparent text-slate-100 placeholder-transparent focus:outline-none"
      />
      <label
        htmlFor="email"
        className={
          "absolute left-3 transition-all duration-150 px-1 pointer-events-none " +
          "top-0 -translate-y-1/2 text-xs text-slate-400 bg-slate-900/80 " +
          "peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:bg " +
          "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[#0077b6] peer-focus:text-xs"
        }
      >
        Email
      </label>
    </div>
  </div>

  <div className="flex justify-center mt-4">
        <button
          onClick={handleSave}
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