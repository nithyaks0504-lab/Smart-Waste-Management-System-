import { useEffect, useState } from "react";
import { api } from "../../api/http.js";

const blank = { name: "", description: "", is_active: true };

export function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const { data } = await api.get("/admin/categories");
    setCategories(data.categories);
  }

  useEffect(() => { load(); }, []);

  async function submit(event) {
    event.preventDefault();
    if (editingId) {
      await api.put(`/admin/categories/${editingId}`, form);
    } else {
      await api.post("/admin/categories", form);
    }
    setForm(blank);
    setEditingId(null);
    load();
  }

  function edit(category) {
    setEditingId(category.id);
    setForm({ name: category.name, description: category.description || "", is_active: Boolean(category.is_active) });
  }

  async function remove(id) {
    if (confirm("Delete this category?")) {
      await api.delete(`/admin/categories/${id}`);
      load();
    }
  }

  return (
    <section className="split-layout">
      <form className="panel compact-panel" onSubmit={submit}>
        <div className="section-heading"><p className="eyebrow">Waste Category Management</p><h2>{editingId ? "Edit Category" : "Add Category"}</h2></div>
        <label>Category Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
        <label>Description<textarea rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <label className="checkbox-row"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Active</label>
        <button className="primary-button">{editingId ? "Update Category" : "Add Category"}</button>
      </form>
      <div className="panel">
        <div className="section-heading"><p className="eyebrow">Categories</p><h2>Available Waste Types</h2></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{categories.map((cat) => <tr key={cat.id}><td>{cat.name}</td><td>{cat.description}</td><td>{cat.is_active ? "Active" : "Hidden"}</td><td><button className="small-button" onClick={() => edit(cat)}>Edit</button><button className="danger-button" onClick={() => remove(cat.id)}>Delete</button></td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
