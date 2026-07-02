import { BarChart3, CheckCircle2, ClipboardList, Clock3, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../../api/http.js";
import { StatCard } from "../../components/StatCard.jsx";

export function AdminReports() {
  const [report, setReport] = useState({ totals: {}, byCategory: [] });

  useEffect(() => {
    api.get("/admin/reports").then(({ data }) => setReport(data));
  }, []);

  return (
    <section className="content-stack">
      <div className="stat-grid">
        <StatCard label="Total Requests" value={report.totals.total} icon={ClipboardList} />
        <StatCard label="Pending Requests" value={report.totals.pending} icon={Clock3} tone="amber" />
        <StatCard label="Completed Requests" value={report.totals.completed} icon={CheckCircle2} tone="green" />
        <StatCard label="Cancelled Requests" value={report.totals.cancelled} icon={XCircle} tone="red" />
      </div>
      <div className="panel">
        <div className="section-heading"><p className="eyebrow">Reports</p><h2>Requests by Category</h2></div>
        <div className="report-bars">
          {report.byCategory.map((item) => (
            <div className="report-row" key={item.name}>
              <span><BarChart3 size={16} /> {item.name}</span>
              <div><i style={{ width: `${Math.max(8, Number(item.total) * 18)}px` }} /></div>
              <strong>{item.total}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
