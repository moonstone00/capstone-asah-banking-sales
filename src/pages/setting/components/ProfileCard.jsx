import React, { useState } from "react";

export default function ProfileCard({ onUpdate, loading = false }) {
  const [fullName, setFullname] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSave = () => {
    onUpdate?.({ fullname: fullName, name, email });
  };

  const Field = ({ id, label, value, onChange, type = "text" }) => (
    <div className="relative mb-6">
      <input
        id={id}
        type={type}
        placeholder=" "
        value={value}
        onChange={onChange}
        className="
          peer w-full h-11 px-4
          rounded-lg
          bg-slate-950/70
          border border-slate-700
          text-slate-100
          placeholder-transparent
          focus:outline-none
          focus:border-cyan-500
          focus:ring-1 focus:ring-cyan-500/40
        "
      />
      <label
        htmlFor={id}
        className="
          absolute left-3 top-0 -translate-y-1/2
          px-1 text-xs
          text-slate-400 bg-slate-950
          transition-all
          peer-placeholder-shown:top-1/2
          peer-placeholder-shown:text-sm
          peer-placeholder-shown:text-slate-500
          peer-placeholder-shown:-translate-y-1/2
          peer-focus:top-0
          peer-focus:text-xs
          peer-focus:text-cyan-400
        "
      >
        {label}
      </label>
    </div>
  );

  return (
    <div className="w-full">
      <h3 className="mb-4 text-sm font-medium text-slate-300">
        Profile Information
      </h3>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur p-6 shadow-lg">
        <Field
          id="fullname"
          label="Full Name"
          value={fullName}
          onChange={(e) => setFullname(e.target.value)}
        />
        <Field
          id="username"
          label="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mt-5 flex justify-center">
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
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </div>
  );
}
