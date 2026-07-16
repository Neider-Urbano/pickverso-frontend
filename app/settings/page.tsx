"use client";

// Core
import { useState } from "react";

// Api
import { Role } from "@/lib/api/AuthApi";
import { useAuth } from "@/lib/auth-context";

// Components
import ProfileTab from "./components/ProfileTab";
import AlertsTab from "./components/AlertsTab";
import PayoutsTab from "./components/PayoutsTab";
import SecurityTab from "./components/SecurityTab";
import SettingsSidebar from "./components/SettingsSidebar";

export type SettingsTab = "profile" | "security" | "payouts" | "alerts";

export default function SettingsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const isTipster = user?.role === Role.TIPSTER;

  const tabs: { key: SettingsTab; label: string; icon: string }[] = [
    { key: "profile", label: "Profile", icon: "👤" },
    { key: "security", label: "Security", icon: "🔒" },
    ...(isTipster
      ? [{ key: "payouts" as SettingsTab, label: "Payouts", icon: "💳" }]
      : []),
    { key: "alerts", label: "Alerts", icon: "🔔" },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-xl font-bold text-text">Account Settings</h1>
          <p className="text-sm text-text-muted mt-1">
            Manage your profile visibility, tipster metrics, and personal
            information.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Sidebar */}
          <SettingsSidebar
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Content */}
          <div className="flex-1 min-w-0 flex flex-col gap-4">
            {activeTab === "profile" && <ProfileTab isTipster={isTipster} />}
            {activeTab === "security" && <SecurityTab />}
            {activeTab === "payouts" && isTipster && <PayoutsTab />}
            {activeTab === "alerts" && <AlertsTab />}
          </div>
        </div>
      </div>
    </div>
  );
}
