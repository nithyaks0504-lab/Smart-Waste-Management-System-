import { CheckCircle2, ClipboardList, Clock3, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../../api/http.js";
import { StatCard } from "../../components/StatCard.jsx";

export function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/admin/dashboard").then(({ data }) => setStats(data.stats));
  }, []);

  return (
    <section className="content-stack">
      <div className="stat-grid">
        <StatCard label="Total Users" value={stats.totalUsers} icon={Users} />
        <StatCard label="Total Pickup Requests" value={stats.totalPickupRequests} icon={ClipboardList} tone="blue" />
        <StatCard label="Pending Requests" value={stats.pendingRequests} icon={Clock3} tone="amber" />
        <StatCard label="Completed Requests" value={stats.completedRequests} icon={CheckCircle2} tone="green" />
      </div>
      <div className="feature-band">
        <div>
          <p className="eyebrow">Control Center</p>
          <h2>Monitor waste pickup flow and keep operations moving.</h2>
          <p>Review users, manage categories, update pickup status, and view reports from the admin panel.</p>
        </div>
      </div>
    </section>
  );
}
