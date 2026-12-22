
import { useEffect, useState } from "react";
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

function LiveMonitoring() {
  const [data, setData] = useState<BandwidthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchBandwidth = async () => {
      try {
        const response = await api.get<BandwidthResponse>(
          "/network/bandwidth"
        );

        if (active) {
          setData(response.data);
          setError("");
          setLoading(false);
        }
      } catch {
        if (active) {
          setError("Unable to retrieve network data. Check your backend.");
          setLoading(false);
        }
      }
    };

    fetchBandwidth();

    const interval = window.setInterval(fetchBandwidth, 3000);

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

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-semibold text-slate-200">
          Live Network Monitoring
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          Monitor real-time network bandwidth across system interfaces.
        </p>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <span className={`h-2 w-2 rounded-full ${
          error ? "bg-red-400" : data ? "bg-green-600" : "bg-yellow-600"
        }`} />

        <span className="text-slate-400">
          {error ? "Connection Error" : data ? "Monitoring Active" : "Connecting..."}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
              <p className="text-sm text-slate-400">
                Total Download Speed
              </p>

              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {totalDownload.toFixed(3)}
                <span className="text-sm text-slate-500 ml-2">Mbps</span>
              </h2>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
              <p className="text-sm text-slate-400">
                Total Upload Speed
              </p>

              <h2 className="text-3xl font-semibold text-slate-200 mt-3">
                {totalUpload.toFixed(3)}
                <span className="text-sm text-slate-500 ml-2">Mbps</span>
              </h2>
            </div>

          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6">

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
                          <span className={isActive ? "text-green-600" : "text-slate-500"}>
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
