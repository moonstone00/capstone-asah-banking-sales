// src/pages/AccountSettings.jsx
import React from "react";
import ProfileCard from "../../pages/setting/components/ProfileCard";
import PasswordCard from "../../pages/setting/components/PasswordCard";
import Layout from "../../components/Layout";

export default function AccountSettings() {
  return (
    <Layout>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Setting</h1>
      </header>
      <div className=" bg-slate-950 p-8 rounded-2xl text-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ProfileCard />
            <PasswordCard />
          </div>
        </div>
      </div>
    </Layout>
  );
}
