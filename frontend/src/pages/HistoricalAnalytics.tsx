
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import api from "../services/api";

interface Measurement {
  id: number;
  interface: string;
  upload_mbps: number;
  download_mbps: number;
  recorded_at: string;
}

interface HistoryResponse {
  status: string;
  total_records: number;
  measurements: Measurement[];
}

interface ChartPoint {
  time: string;
  upload: number;
  download: number;
}

function HistoricalAnalytics() {
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await api.get<HistoryResponse>(
          "/network/history?limit=100"
        );

        const records = response.data.measurements;

        setMeasurements(records);

        // Group measurements by collection timestamp.
        const grouped = new Map<string, ChartPoint>();

        records.forEach((item) => {
          const existing = grouped.get(item.recorded_at);

          if (existing) {
            existing.upload += item.upload_mbps;
            existing.download += item.download_mbps;
          } else {
            grouped.set(item.recorded_at, {
              time: new Date(item.recorded_at).toLocaleTimeString(),
              upload: item.upload_mbps,
              download: item.download_mbps,
            });
          }
        });

        setChartData(
          Array.from(grouped.values()).map((point) => ({
            ...point,
            upload: Number(point.upload.toFixed(3)),
            download: Number(point.download.toFixed(3)),
          }))
        );

        setError("");
      } catch {
        setError("Unable to load historical network data.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const totalUpload = measurements.reduce(
    (sum, item) => sum + item.upload_mbps,
    0
  );

  const totalDownload = measurements.reduce(
    (sum, item) => sum + item.download_mbps,
    0
  );

  const chartCard =
    "rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-200">
          Historical Network Analytics
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          Explore previously recorded network bandwidth measurements.
        </p>
      </div>

      {loading && (
        <p className="text-sm text-slate-400">
          Loading historical measurements...
        </p>
      )}

      {error && (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className={chartCard}>
              <p className="text-sm text-slate-400">Total Records</p>
              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {measurements.length}
              </h2>
            </div>

            <div className={chartCard}>
              <p className="text-sm text-slate-400">Recorded Upload</p>
              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {totalUpload.toFixed(3)}
                <span className="text-sm text-slate-500 ml-2">Mbps</span>
              </h2>
            </div>

            <div className={chartCard}>
              <p className="text-sm text-slate-400">Recorded Download</p>
              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {totalDownload.toFixed(3)}
                <span className="text-sm text-slate-500 ml-2">Mbps</span>
              </h2>
            </div>
          </div>

          <div className={chartCard}>
            <h2 className="text-lg font-medium text-slate-200 mb-2">
              Historical Bandwidth Trends
            </h2>

            <p className="text-xs text-slate-500 mb-5">
              Interface totals grouped by measurement timestamp · Mbps
            </p>

            {chartData.length === 0 ? (
              <p className="text-sm text-slate-400">
                No historical measurements available yet.
              </p>
            ) : (
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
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

                    <Legend />

                    <Line
                      type="monotone"
                      dataKey="download"
                      name="Download"
                      stroke="#52647B"
                      strokeWidth={2}
                      dot={true}
                    />

                    <Line
                      type="monotone"
                      dataKey="upload"
                      name="Upload"
                      stroke="#655D79"
                      strokeWidth={2}
                      dot={true}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className={chartCard}>
            <h2 className="text-lg font-medium text-slate-200 mb-5">
              Stored Network Measurements
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-slate-500 border-b border-[var(--border)]">
                  <tr>
                    <th className="py-3">Interface</th>
                    <th className="py-3">Download (Mbps)</th>
                    <th className="py-3">Upload (Mbps)</th>
                    <th className="py-3">Recorded At</th>
                  </tr>
                </thead>

                <tbody>
                  {measurements.map((item) => (
                    <tr
                      key={item.id}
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

                      <td className="py-4 text-slate-400">
                        {new Date(item.recorded_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default HistoricalAnalytics;
