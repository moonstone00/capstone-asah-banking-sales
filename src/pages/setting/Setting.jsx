// src/pages/setting/Setting.jsx
import React, { useCallback, useState } from "react";
import ProfileCard from "../../pages/setting/components/ProfileCard";
import PasswordCard from "../../pages/setting/components/PasswordCard";
import { settingProfile } from "../../api/fetchApi"; // axios version
import axios from "axios";

export default function AccountSettings() {
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = useCallback(async (payload) => {
    setLoading(true);
    try {
      // pastikan payload: { fullname, name, email }
      // jika backend method PUT ubah settingProfile ke api.put
      const data = await settingProfile(payload);
      alert("Profile updated successfully");
      console.log("Profile update response:", data);
      window.dispatchEvent(new Event('profileUpdated'));
      // update UI jika perlu
      return data;
    } catch (err) {
      console.error("Error updating profile:", err?.response?.data || err.message);
      alert("Gagal update profile: " + (err?.response?.data?.message || err.message));
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUpdatePassword = async (payload) => {
    try {
      await axios.put(
        "/api/settings/change-password",
        {
          currentPassword: payload.currentPassword,
          newPassword: payload.newPassword,
          confirmPassword: payload.newPassword, // jika backend butuh
        },
        { withCredentials: true }
      );

      alert("Password updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update password");
    }
  };
  
  return (
    <>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl text-slate-100 font-semibold">Setting</h1>
      </header>
      <div className="bg-slate-950 p-8 rounded-2xl text-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ProfileCard onUpdate={handleUpdateProfile} loading={loading} />
            <PasswordCard onUpdate={handleUpdatePassword} loading={loading}/>
          </div>
        </div>
      </div>
    </>
  );
}
