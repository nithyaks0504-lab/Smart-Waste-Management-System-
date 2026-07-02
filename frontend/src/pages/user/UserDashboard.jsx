import { CheckCircle2, Clock3, ClipboardList } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api/http.js";
import { StatCard } from "../../components/StatCard.jsx";

export function UserDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/pickups/dashboard").then(({ data }) => setStats(data.stats));
  }, []);

  return (
    <section className="content-stack">
      <div className="stat-grid">
        <StatCard label="Total Pickup Requests" value={stats.total} icon={ClipboardList} />
        <StatCard label="Pending Requests" value={stats.pending} icon={Clock3} tone="amber" />
        <StatCard label="Completed Requests" value={stats.completed} icon={CheckCircle2} tone="blue" />
      </div>
      <div className="feature-band">
        <div>
          <p className="eyebrow">Waste Pickup</p>
          <h2>Book a collection with categorized tracking.</h2>
          <p>Submit your pickup request with address, category, weight, preferred date, and description.</p>
        </div>
        <Link className="primary-button link-button" to="/dashboard/request">Request Waste Pickup</Link>
      </div>
    </section>
  );
}
