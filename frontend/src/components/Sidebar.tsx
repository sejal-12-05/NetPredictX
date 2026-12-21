
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Activity,
  ChartNoAxesCombined,
  BrainCircuit,
  ShieldAlert,
  Network,
  SlidersHorizontal,
  FileBarChart,
  Settings,
  ChevronLeft,
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Overview", icon: LayoutDashboard, path: "/" },
      { name: "Live Monitoring", icon: Activity, path: "/monitoring" },
      { name: "Traffic Analytics", icon: ChartNoAxesCombined, path: "/analytics" },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      { name: "AI Predictions", icon: BrainCircuit, path: "/predictions" },
      { name: "Anomaly Detection", icon: ShieldAlert, path: "/anomalies" },
      { name: "Network Topology", icon: Network, path: "/topology" },
    ],
  },
  {
    title: "OPTIMIZATION",
    items: [
      { name: "Digital Twin", icon: Activity, path: "/digital-twin" },
      { name: "QoS Optimization", icon: SlidersHorizontal, path: "/qos" },
      { name: "Reports", icon: FileBarChart, path: "/reports" },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[var(--bg-sidebar)] border-r border-[var(--border)] flex flex-col">

      <div className="h-20 flex items-center px-6 border-b border-[var(--border)]">
        <div>
          <h1 className="text-xl font-bold tracking-wide text-slate-200">
            NetPredict <span className="text-slate-400">X</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            NETWORK INTELLIGENCE
          </p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-7">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="text-[10px] font-semibold tracking-[2px] text-slate-500 mb-3 px-3">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${
                        isActive
                          ? "bg-[#273449] text-slate-100"
                          : "text-slate-400 hover:bg-[#1A2433] hover:text-slate-200"
                      }`
                    }
                  >
                    <Icon size={18} strokeWidth={1.7} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-[var(--border)]">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `w-full flex items-center gap-3 px-3 py-3 text-sm rounded-lg ${
              isActive
                ? "text-slate-100 bg-[#273449]"
                : "text-slate-400 hover:text-slate-200"
            }`
          }
        >
          <Settings size={18} />
          Settings
        </NavLink>

        <div className="flex items-center justify-between mt-3 px-3">
          <p className="text-xs text-slate-600">Version 1.0.0</p>
          <ChevronLeft size={16} className="text-slate-500" />
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
