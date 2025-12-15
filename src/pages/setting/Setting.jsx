import React, { useState, useEffect } from "react";
import AlertSnackbar from "../../components/AlertSnackbar";
import { useSetting } from "../../hooks/useSetting/useSetting";
import PasswordCard from "./components/PasswordCard";
import ProfileCard from "./components/ProfileCard";

export default function Setting() {
  const { profileData, isProfileLoading, updateProfile, updatePassword, refetchProfile } = useSetting();
  const [alert, setAlert] = useState({ open: false, message: "", severity: "success" });
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (values) => {
    try {
      setLoading(true);
      await updateProfile.mutateAsync(values);
      setAlert({ open: true, message: "Profile updated successfully", severity: "success" });
      refetchProfile();
    } catch (err) {
      setAlert({ open: true, message: err?.response?.data?.message || "Failed to update profile", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (values) => {
    try {
      setLoading(true);
      await updatePassword.mutateAsync(values);
      setAlert({ open: true, message: "Password updated successfully", severity: "success" });
    } catch (err) {
      setAlert({ open: true, message: err?.response?.data?.message || "Failed to update password", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (isProfileLoading) return <p className="text-white">Loading...</p>;

  return (
    <>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl text-slate-100 font-semibold">Setting</h1>
      </header>

      <div className="bg-slate-950 p-8 rounded-2xl text-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ProfileCard
              onUpdate={handleUpdateProfile}
              loading={loading}
              initialData={profileData} // <- prefill data
            />
            <PasswordCard
              onUpdate={handleUpdatePassword}
              loading={loading}
            />
          </div>
        </div>
      </div>

      <AlertSnackbar
        open={alert.open}
        message={alert.message}
        severity={alert.severity}
        onClose={() => setAlert({ ...alert, open: false })}
      />
    </>
  );
}
