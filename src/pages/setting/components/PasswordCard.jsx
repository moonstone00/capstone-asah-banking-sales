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
    onUpdate?.({ currentPassword, newPassword, confirmPassword });
  };

  const Field = ({
    id,
    label,
    value,
    onChange,
    show,
    setShow,
  }) => (
    <div className="relative mb-6">
      <input
        id={id}
        type={show ? "text" : "password"}
        placeholder=" "
        value={value}
        onChange={onChange}
        className="
          peer w-full h-11 px-4 pr-11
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

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
      >
        {show ? <Eye size={18} /> : <EyeOff size={18} />}
      </button>
    </div>
  );

  return (
    <div className="w-full">
      <h3 className="mb-4 text-sm font-medium text-slate-300">
        Change Password
      </h3>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur p-6 shadow-lg">
        <Field
          id="currentPassword"
          label="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          show={showCurrent}
          setShow={setShowCurrent}
        />

        <Field
          id="newPassword"
          label="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          show={showNew}
          setShow={setShowNew}
        />

        <Field
          id="confirmPassword"
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          show={showConfirm}
          setShow={setShowConfirm}
        />
      </div>

      <div className="mt-5 flex justify-center">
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
