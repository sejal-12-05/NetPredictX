
import {
  Activity,
  Gauge,
  Wifi,
  Network,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import MetricCard from "../components/MetricCard";

const trafficData = [
  { time: "10:00", incoming: 42, outgoing: 28 },
  { time: "10:05", incoming: 55, outgoing: 35 },
  { time: "10:10", incoming: 48, outgoing: 32 },
  { time: "10:15", incoming: 68, outgoing: 44 },
  { time: "10:20", incoming: 60, outgoing: 39 },
  { time: "10:25", incoming: 75, outgoing: 51 },
  { time: "10:30", incoming: 63, outgoing: 46 },
  { time: "10:35", incoming: 82, outgoing: 58 },
];

function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-200">
          Network Overview
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          Real-time network performance and intelligence dashboard
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <MetricCard
          title="Bandwidth Usage"
          value="68.4"
          unit="Mbps"
          change="+8.2%"
          trend="up"
          icon={Activity}
        />

        <MetricCard
          title="Average Latency"
          value="24"
          unit="ms"
          change="-3.5%"
          trend="down"
          icon={Gauge}
        />

        <MetricCard
          title="Packet Loss"
          value="0.8"
          unit="%"
          change="-0.2%"
          trend="down"
          icon={Wifi}
        />

        <MetricCard
          title="Active Devices"
          value="128"
          unit="devices"
          change="+12"
          trend="up"
          icon={Network}
        />

      </div>

      {/* Traffic Chart */}
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-semibold text-slate-200">
              Network Traffic Analysis
            </h2>

            <p className="text-xs text-slate-500 mt-1">
              Incoming and outgoing traffic
            </p>
          </div>

          <span className="text-xs text-slate-500">
            Last 40 minutes
          </span>
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trafficData}>

              <defs>
                <linearGradient id="incomingGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#52647B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#52647B" stopOpacity={0} />
                </linearGradient>

                <linearGradient id="outgoingGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#655D79" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#655D79" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#273449"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                stroke="#8492a6"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#8492a6"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                unit=" Mbps"
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#111827",
                  border: "1px solid #273449",
                  borderRadius: "8px",
                  color: "#cbd5e1",
                }}
              />

              <Area
                type="monotone"
                dataKey="incoming"
                name="Incoming"
                stroke="#52647B"
                fill="url(#incomingGradient)"
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="outgoing"
                name="Outgoing"
                stroke="#655D79"
                fill="url(#outgoingGradient)"
                strokeWidth={2}
              />

            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex gap-6 mt-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-[#52647B]" />
            Incoming Traffic
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-[#655D79]" />
            Outgoing Traffic
          </div>
        </div>

      </div>

      {/* Network Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6">

          <h2 className="text-base font-semibold text-slate-200">
            Network Health
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Current system performance indicator
          </p>

          <div className="flex items-center gap-5 mt-7">

            <div className="w-24 h-24 rounded-full border-[7px] border-[#52647B] border-r-[#273449] flex items-center justify-center">
              <span className="text-xl font-semibold text-slate-200">
                94%
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-300">
                Healthy Network
              </p>

              <p className="text-xs text-slate-500 mt-2">
                Overall network performance is stable.
              </p>

              <p className="text-xs text-slate-500 mt-2">
                No critical issues detected.
              </p>
            </div>

          </div>
        </div>

        {/* AI Prediction */}
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6">

          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-200">
              AI Network Insights
            </h2>

            <span className="text-xs text-[#8b819f] bg-[#292637] px-3 py-1 rounded-full">
              AI Module
            </span>
          </div>

          <div className="mt-6 space-y-5">

            <div className="flex gap-3">
              <ArrowUpRight size={18} className="text-slate-400 mt-1" />

              <div>
                <p className="text-sm text-slate-300">
                  Traffic demand is increasing
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Sample observation based on dashboard data.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <ArrowDownRight size={18} className="text-slate-400 mt-1" />

              <div>
                <p className="text-sm text-slate-300">
                  Latency is within the displayed target
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Continue monitoring network performance.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
