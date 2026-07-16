"use client";

//  Interfaces
import { SettingsTab } from "../page";

interface Tab {
  key: SettingsTab;
  label: string;
  icon: string;
}

interface Props {
  tabs: Tab[];
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
}

export default function SettingsSidebar({
  tabs,
  activeTab,
  onTabChange,
}: Props) {
  return (
    <div className="w-full md:w-48 shrink-0">
      <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap w-full text-left ${
              activeTab === tab.key
                ? "bg-accent/10 text-accent border border-accent/20"
                : "text-text-muted hover:bg-bg-hover hover:text-text border border-transparent"
            }`}
          >
            <span className="text-base">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
