import { ClipboardList, LayoutDashboard, LogOut, Recycle } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export function UserLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Recycle />
          <span>Smart Waste</span>
        </div>
        <nav>
          <NavLink to="/dashboard" end><LayoutDashboard size={18} /> Dashboard</NavLink>
          <NavLink to="/dashboard/request"><Recycle size={18} /> Request Pickup</NavLink>
          <NavLink to="/dashboard/requests"><ClipboardList size={18} /> My Requests</NavLink>
        </nav>
        <button className="ghost-button" onClick={logout}><LogOut size={18} /> Logout</button>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <div>
            <p>Welcome back</p>
            <h1>{user?.name}</h1>
          </div>
          <span className="role-pill">User Panel</span>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
