import { useEffect, useState } from "react";
import { api } from "../../api/http.js";
import { StatusBadge } from "../../components/StatusBadge.jsx";

const statuses = ["Pending", "InProgress", "Completed", "Cancelled"];

export function AdminPickups() {
  const [requests, setRequests] = useState([]);

  async function load() {
    const { data } = await api.get("/admin/pickups");
    setRequests(data.requests);
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await api.put(`/admin/pickups/${id}/status`, { status });
    load();
  }

  async function remove(id) {
    if (confirm("Delete this pickup request?")) {
      await api.delete(`/admin/pickups/${id}`);
      load();
    }
  }

  return (
    <section className="panel">
      <div className="section-heading"><p className="eyebrow">Pickup Request Management</p><h2>All Pickup Requests</h2></div>
      <div className="table-wrap wide-table">
        <table>
          <thead><tr><th>ID</th><th>User</th><th>Category</th><th>Weight</th><th>Pickup Date</th><th>Status</th><th>Update</th><th>Action</th></tr></thead>
          <tbody>{requests.map((item) => <tr key={item.id}><td>#{item.id}</td><td><strong>{item.full_name}</strong><span>{item.mobile}</span></td><td>{item.category_name}</td><td>{item.approximate_weight} kg</td><td>{new Date(item.preferred_pickup_date).toLocaleDateString()}</td><td><StatusBadge status={item.status} /></td><td><select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></td><td><button className="danger-button" onClick={() => remove(item.id)}>Delete</button></td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
