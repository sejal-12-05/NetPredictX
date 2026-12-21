
import type { ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

interface DashboardLayoutProps {
  children: ReactNode;
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[var(--bg-main)]">

      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Top Navigation */}
        <Topbar />

        {/* Dashboard Content */}
        <main className="flex-1 p-8">
          {children}
        </main>

      </div>
    </div>
  );
}

export default DashboardLayout;
