import {
  BarChart3,
  ClipboardList,
  Layers3,
  LayoutDashboard,
  LogOut,
  Recycle,
  Users
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export function AdminLayout() {
  const { logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar admin-sidebar">
        <div className="brand">
          <Recycle />
          <span>Smart Waste</span>
        </div>
        <nav>
          <NavLink to="/admin" end><LayoutDashboard size={18} /> Dashboard</NavLink>
          <NavLink to="/admin/users"><Users size={18} /> Users</NavLink>
          <NavLink to="/admin/categories"><Layers3 size={18} /> Categories</NavLink>
          <NavLink to="/admin/pickups"><ClipboardList size={18} /> Requests</NavLink>
          <NavLink to="/admin/reports"><BarChart3 size={18} /> Reports</NavLink>
        </nav>
        <button className="ghost-button" onClick={logout}><LogOut size={18} /> Logout</button>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <div>
            <p>Operations center</p>
            <h1>Administrator Dashboard</h1>
          </div>
          <span className="role-pill admin">Admin Panel</span>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
