import { LockKeyhole, Recycle } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../state/AuthContext.jsx";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const user = await login(form);
      navigate(user.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-hero">
        <Recycle size={42} />
        <h1>Smart Waste Collection Management System</h1>
        <p>Manage pickups, categories, request tracking, and reports from one polished workspace.</p>
      </div>
      <form className="auth-card" onSubmit={submit}>
        <LockKeyhole size={28} />
        <h2>Sign in</h2>
        {error ? <div className="alert">{error}</div> : null}
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
        <button className="primary-button">Login</button>
        <p className="form-note">New user? <Link to="/register">Create account</Link></p>
      </form>
    </section>
  );
}
