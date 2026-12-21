
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import SectionPage from "./pages/SectionPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          }
        />

        <Route path="/monitoring" element={
          <DashboardLayout>
            <SectionPage title="Live Monitoring" description="Monitor network performance and live metrics." />
          </DashboardLayout>
        } />

        <Route path="/analytics" element={
          <DashboardLayout>
            <SectionPage title="Traffic Analytics" description="Analyze network traffic patterns and application usage." />
          </DashboardLayout>
        } />

        <Route path="/predictions" element={
          <DashboardLayout>
            <SectionPage title="AI Predictions" description="Predict network congestion and future traffic demand." />
          </DashboardLayout>
        } />

        <Route path="/anomalies" element={
          <DashboardLayout>
            <SectionPage title="Anomaly Detection" description="Identify unusual network behaviour." />
          </DashboardLayout>
        } />

        <Route path="/topology" element={
          <DashboardLayout>
            <SectionPage title="Network Topology" description="Explore network devices and connections." />
          </DashboardLayout>
        } />

        <Route path="/digital-twin" element={
          <DashboardLayout>
            <SectionPage title="Digital Twin" description="Simulate network conditions and what-if scenarios." />
          </DashboardLayout>
        } />

        <Route path="/qos" element={
          <DashboardLayout>
            <SectionPage title="QoS Optimization" description="Analyze and optimize application traffic priorities." />
          </DashboardLayout>
        } />

        <Route path="/reports" element={
          <DashboardLayout>
            <SectionPage title="Reports" description="Review network performance reports and comparisons." />
          </DashboardLayout>
        } />

        <Route path="/settings" element={
          <DashboardLayout>
            <SectionPage title="Settings" description="Manage platform configuration." />
          </DashboardLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
