import React from "react";
import axios from "axios";
import ProfileCard from "../../pages/setting/components/ProfileCard";
import PasswordCard from "../../pages/setting/components/PasswordCard";
import Layout from "../../components/Layout";

export default function AccountSettings() {

  const handleUpdatePassword = async (payload) => {
    try {
      await axios.put(
        "http://localhost:5000/api/settings/change-password",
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
    <Layout>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Setting</h1>
      </header>
      <div className=" bg-slate-950 p-8 rounded-2xl text-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ProfileCard />

            {/* ⬇️ Kirim fungsi ke PasswordCard */}
            <PasswordCard onUpdate={handleUpdatePassword} />

          </div>
        </div>
      </div>
    </Layout>
  );
}
