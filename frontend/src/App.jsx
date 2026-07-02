import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./state/AuthContext.jsx";
import { AdminLayout } from "./layouts/AdminLayout.jsx";
import { UserLayout } from "./layouts/UserLayout.jsx";
import { AdminCategories } from "./pages/admin/AdminCategories.jsx";
import { AdminDashboard } from "./pages/admin/AdminDashboard.jsx";
import { AdminPickups } from "./pages/admin/AdminPickups.jsx";
import { AdminReports } from "./pages/admin/AdminReports.jsx";
import { AdminUsers } from "./pages/admin/AdminUsers.jsx";
import { Login } from "./pages/auth/Login.jsx";
import { Register } from "./pages/auth/Register.jsx";
import { MyRequests } from "./pages/user/MyRequests.jsx";
import { RequestPickup } from "./pages/user/RequestPickup.jsx";
import { UserDashboard } from "./pages/user/UserDashboard.jsx";

function Protected({ children, admin = false }) {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (admin && !isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <Protected>
            <UserLayout />
          </Protected>
        }
      >
        <Route index element={<UserDashboard />} />
        <Route path="request" element={<RequestPickup />} />
        <Route path="requests" element={<MyRequests />} />
      </Route>
      <Route
        path="/admin"
        element={
          <Protected admin>
            <AdminLayout />
          </Protected>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="pickups" element={<AdminPickups />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>
    </Routes>
  );
}
