
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import api from "../services/api";

interface NetworkInterface {
  interface: string;
  upload_mbps: number;
  download_mbps: number;
}

interface BandwidthResponse {
  status: string;
  measurement_interval_seconds: number;
  interfaces: NetworkInterface[];
}

interface BandwidthHistory {
  time: string;
  upload: number;
  download: number;
}

interface LatencyResponse {
  status: string;
  target: string;
  latency_ms: number | null;
}

function LiveMonitoring() {
  const [data, setData] = useState<BandwidthResponse | null>(null);
  const [history, setHistory] = useState<BandwidthHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [latency, setLatency] = useState<number | null>(null);
  const [latencyError, setLatencyError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchBandwidth = async () => {
      try {
        const response = await api.get<BandwidthResponse>(
          "/network/bandwidth"
        );

        if (active) {
          const newData = response.data;

          setData(newData);
          setError("");
          setLoading(false);

          const activeInterfaces = newData.interfaces.filter(
            (item) =>
              item.upload_mbps > 0 || item.download_mbps > 0
          );

          const upload = activeInterfaces.reduce(
            (sum, item) => sum + item.upload_mbps,
            0
          );

          const download = activeInterfaces.reduce(
            (sum, item) => sum + item.download_mbps,
            0
          );

          const newPoint = {
            time: new Date().toLocaleTimeString(),
            upload: Number(upload.toFixed(3)),
            download: Number(download.toFixed(3)),
          };

          setHistory((previous) =>
            [...previous, newPoint].slice(-20)
          );
        }
      } catch {
        if (active) {
          setError("Unable to retrieve network data. Check your backend.");
          setLoading(false);
        }
      }
    };

    const fetchLatency = async () => {
      try {
        const response = await api.get<LatencyResponse>(
          "/network/latency"
        );

        if (active) {
          setLatency(response.data.latency_ms);
          setLatencyError(
            response.data.status === "timeout"
              ? "Ping request timed out."
              : ""
          );
        }
      } catch {
        if (active) {
          setLatencyError("Unable to retrieve latency.");
        }
      }
    };

    fetchBandwidth();
    fetchLatency();

    const interval = window.setInterval(() => {
      fetchBandwidth();
      fetchLatency();
    }, 3000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const activeInterfaces =
    data?.interfaces.filter(
      (item) => item.upload_mbps > 0 || item.download_mbps > 0
    ) ?? [];

  const totalUpload = activeInterfaces.reduce(
    (sum, item) => sum + item.upload_mbps,
    0
  );

  const totalDownload = activeInterfaces.reduce(
    (sum, item) => sum + item.download_mbps,
    0
  );

  const chartCard =
    "rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6";

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-semibold text-slate-200">
          Live Network Monitoring
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          Monitor real-time network bandwidth and latency across your system.
        </p>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <span
          className={`h-2 w-2 rounded-full ${
            error ? "bg-red-400" : data ? "bg-green-600" : "bg-yellow-600"
          }`}
        />

        <span className="text-slate-400">
          {error
            ? "Connection Error"
            : data
              ? "Monitoring Active"
              : "Connecting..."}
        </span>

        <span className="text-slate-600 ml-auto">
          Auto-refresh: 3 seconds
        </span>
      </div>

      {error && (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {loading && !data && !error && (
        <p className="text-sm text-slate-400">
          Collecting network measurements...
        </p>
      )}

      {data && (
        <>
          {/* Network Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {/* Download Speed */}
            <div className={chartCard}>
              <p className="text-sm text-slate-400">
                Total Download Speed
              </p>

              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {totalDownload.toFixed(3)}
                <span className="text-sm text-slate-500 ml-2">Mbps</span>
              </h2>
            </div>

            {/* Upload Speed */}
            <div className={chartCard}>
              <p className="text-sm text-slate-400">
                Total Upload Speed
              </p>

              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {totalUpload.toFixed(3)}
                <span className="text-sm text-slate-500 ml-2">Mbps</span>
              </h2>
            </div>

            {/* Network Latency */}
            <div className={chartCard}>
              <p className="text-sm text-slate-400">
                Network Latency
              </p>

              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {latency !== null ? latency : "--"}
                <span className="text-sm text-slate-500 ml-2">ms</span>
              </h2>

              <p className="text-xs text-slate-500 mt-2">
                Target: 1.1.1.1
              </p>

              {latencyError && (
                <p className="text-xs text-red-400 mt-2">
                  {latencyError}
                </p>
              )}
            </div>

          </div>

          {/* Download Bandwidth Chart */}
          <div className={chartCard}>
            <h2 className="text-lg font-medium text-slate-200 mb-2">
              Download Bandwidth
            </h2>

            <p className="text-xs text-slate-500 mb-5">
              Incoming traffic · Mbps
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={history}>
                  <CartesianGrid
                    stroke="#273449"
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="time"
                    stroke="#8492a6"
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis
                    stroke="#8492a6"
                    tick={{ fontSize: 11 }}
                    width={55}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111827",
                      border: "1px solid #273449",
                      borderRadius: "8px",
                      color: "#cbd5e1",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="download"
                    name="Download"
                    stroke="#52647B"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Upload Bandwidth Chart */}
          <div className={chartCard}>
            <h2 className="text-lg font-medium text-slate-200 mb-2">
              Upload Bandwidth
            </h2>

            <p className="text-xs text-slate-500 mb-5">
              Outgoing traffic · Mbps
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={history}>
                  <CartesianGrid
                    stroke="#273449"
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="time"
                    stroke="#8492a6"
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis
                    stroke="#8492a6"
                    tick={{ fontSize: 11 }}
                    width={55}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111827",
                      border: "1px solid #273449",
                      borderRadius: "8px",
                      color: "#cbd5e1",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="upload"
                    name="Upload"
                    stroke="#655D79"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Network Interface Table */}
          <div className={chartCard}>
            <h2 className="text-lg font-medium text-slate-200 mb-5">
              Network Interfaces
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-slate-500 border-b border-[var(--border)]">
                  <tr>
                    <th className="py-3">Interface</th>
                    <th className="py-3">Download (Mbps)</th>
                    <th className="py-3">Upload (Mbps)</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {data.interfaces.map((item) => {
                    const isActive =
                      item.upload_mbps > 0 || item.download_mbps > 0;

                    return (
                      <tr
                        key={item.interface}
                        className="border-b border-[var(--border)] last:border-0"
                      >
                        <td className="py-4 text-slate-300">
                          {item.interface}
                        </td>

                        <td className="py-4 text-slate-400">
                          {item.download_mbps.toFixed(3)}
                        </td>

                        <td className="py-4 text-slate-400">
                          {item.upload_mbps.toFixed(3)}
                        </td>

                        <td className="py-4">
                          <span
                            className={
                              isActive
                                ? "text-green-600"
                                : "text-slate-500"
                            }
                          >
                            {isActive ? "Active" : "Idle"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default LiveMonitoring;
