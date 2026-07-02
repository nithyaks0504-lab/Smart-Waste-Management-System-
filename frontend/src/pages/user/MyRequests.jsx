import { useEffect, useState } from "react";
import { api } from "../../api/http.js";
import { EmptyState } from "../../components/EmptyState.jsx";
import { StatusBadge } from "../../components/StatusBadge.jsx";

export function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    api.get("/pickups/my").then(({ data }) => setRequests(data.requests));
  }, []);

  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">My Requests</p>
        <h2>Pickup Request History</h2>
      </div>
      {!requests.length ? <EmptyState title="No pickup requests yet" text="Create your first request to see tracking details here." /> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Request ID</th><th>Waste Category</th><th>Pickup Date</th><th>Status</th><th>Request Date</th></tr></thead>
            <tbody>
              {requests.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td>{item.category_name}</td>
                  <td>{new Date(item.preferred_pickup_date).toLocaleDateString()}</td>
                  <td><StatusBadge status={item.status} /></td>
                  <td>{new Date(item.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
