
import {
  Search,
  Bell,
  CircleHelp,
  ChevronDown,
  Activity,
} from "lucide-react";

function Topbar() {
  return (
    <header className="h-20 w-full bg-[var(--bg-sidebar)] border-b border-[var(--border)] flex items-center justify-between px-8">

      {/* Page Title */}
      <div>
        <h2 className="text-lg font-semibold text-slate-200">
          Network Overview
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Monitor, predict and optimize your network
        </p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">

        {/* System Status */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1A2433] border border-[var(--border)]">
          <Activity size={15} className="text-[#647d70]" />
          <span className="text-xs text-slate-400">
            System Online
          </span>
        </div>

        {/* Search */}
        <button className="text-slate-400 hover:text-slate-200">
          <Search size={19} />
        </button>

        {/* Help */}
        <button className="text-slate-400 hover:text-slate-200">
          <CircleHelp size={19} />
        </button>

        {/* Notifications */}
        <button className="relative text-slate-400 hover:text-slate-200">
          <Bell size={19} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#92774f]" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 border-l border-[var(--border)] pl-5">
          <div className="w-9 h-9 rounded-full bg-[#273449] flex items-center justify-center text-sm font-semibold text-slate-300">
            S
          </div>

          <div>
            <p className="text-sm text-slate-300">
              Admin
            </p>
            <p className="text-xs text-slate-500">
              Network Manager
            </p>
          </div>

          <ChevronDown size={15} className="text-slate-500" />
        </div>

      </div>
    </header>
  );
}

export default Topbar;
