import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Komponen Field di luar
const PasswordField = ({ id, label, value, onChange, show, setShow }) => (
  <div className="relative mb-6">
    <input
      id={id}
      type={show ? "text" : "password"}
      placeholder=" "
      value={value}
      onChange={onChange}
      className="peer w-full h-11 px-4 pr-11 rounded-lg bg-slate-950/70 border border-slate-700 text-slate-100 placeholder-transparent focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/40"
    />
    <label
      htmlFor={id}
      className="absolute left-3 top-0 -translate-y-1/2 px-1 text-xs text-slate-400 bg-slate-950 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 peer-focus:text-xs peer-focus:text-cyan-400"
    >
      {label}
    </label>
    <button
      type="button"
      onClick={() => setShow(!show)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
    >
      {show ? <Eye size={18} /> : <EyeOff size={18} />}
    </button>
  </div>
);

export default function PasswordCard({ onUpdate, loading = false }) {
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: ""
  });

  const [visibility, setVisibility] = useState({
    current: false,
    new: false,
    confirm: false
  });

  const handleChange = (e, field) => {
    setPasswords(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleUpdate = () => {
    if (passwords.new && passwords.new !== passwords.confirm) {
      alert("New password and confirm password must match");
      return;
    }
    onUpdate?.({ 
        currentPassword: passwords.current, 
        newPassword: passwords.new, 
        confirmPassword: passwords.confirm 
    });
  };

  return (
    <div className="w-full">
      <h3 className="mb-4 text-sm font-medium text-slate-300">Change Password</h3>
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur p-6 shadow-lg">
        <PasswordField 
            id="current" label="Current Password" value={passwords.current} 
            onChange={(e) => handleChange(e, 'current')} show={visibility.current} 
            setShow={() => setVisibility(v => ({...v, current: !v.current}))} 
        />
        <PasswordField 
            id="new" label="New Password" value={passwords.new} 
            onChange={(e) => handleChange(e, 'new')} show={visibility.new} 
            setShow={() => setVisibility(v => ({...v, new: !v.new}))} 
        />
        <PasswordField 
            id="confirm" label="Confirm Password" value={passwords.confirm} 
            onChange={(e) => handleChange(e, 'confirm')} show={visibility.confirm} 
            setShow={() => setVisibility(v => ({...v, confirm: !v.confirm}))} 
        />
      </div>
      <div className="mt-5 flex justify-center">
        <button
          onClick={handleUpdate}
          disabled={loading}
          className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:opacity-90 disabled:opacity-60 shadow-lg shadow-cyan-500/20"
        >
          {loading ? "Saving..." : "Update Password"}
        </button>
      </div>
    </div>
  );
}