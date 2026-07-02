import { useEffect, useState } from "react";
import { api } from "../../api/http.js";

export function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/users").then(({ data }) => setUsers(data.users));
  }, []);

  return (
    <section className="panel">
      <div className="section-heading"><p className="eyebrow">User Management</p><h2>Registered Users</h2></div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Mobile</th><th>Role</th><th>Joined</th></tr></thead>
          <tbody>{users.map((user) => <tr key={user.id}><td>#{user.id}</td><td>{user.name}</td><td>{user.email}</td><td>{user.mobile}</td><td>{user.role}</td><td>{new Date(user.created_at).toLocaleDateString()}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
