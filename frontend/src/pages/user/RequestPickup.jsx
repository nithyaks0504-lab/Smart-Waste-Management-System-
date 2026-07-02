import { useEffect, useState } from "react";
import { api } from "../../api/http.js";

const initial = {
  full_name: "",
  mobile: "",
  address: "",
  category_id: "",
  approximate_weight: "",
  preferred_pickup_date: "",
  description: ""
};

export function RequestPickup() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/categories").then(({ data }) => setCategories(data.categories));
  }, []);

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await api.post("/pickups", form);
      setForm(initial);
      setMessage("Pickup request submitted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit request.");
    }
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Request Waste Pickup</p>
        <h2>Pickup Details</h2>
      </div>
      {message ? <div className="success">{message}</div> : null}
      {error ? <div className="alert">{error}</div> : null}
      <form className="form-grid" onSubmit={submit}>
        <label>Full Name<input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required /></label>
        <label>Mobile Number<input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} required /></label>
        <label className="span-2">Address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required /></label>
        <label>Waste Category<select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })} required><option value="">Select category</option>{categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}</select></label>
        <label>Approx. Weight (Kg)<input type="number" min="0.1" step="0.1" value={form.approximate_weight} onChange={(e) => setForm({ ...form, approximate_weight: e.target.value })} required /></label>
        <label>Preferred Pickup Date<input type="date" value={form.preferred_pickup_date} onChange={(e) => setForm({ ...form, preferred_pickup_date: e.target.value })} required /></label>
        <label className="span-2">Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows="4" /></label>
        <button className="primary-button">Submit Request</button>
      </form>
    </section>
  );
}
