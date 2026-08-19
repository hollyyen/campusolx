import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const categories = ["Books", "Electronics", "Furniture", "Clothing", "Cycles", "Stationery", "Sports", "Other"];
const conditions = ["New", "Like New", "Good", "Fair", "Used"];

const CreateItem = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "Books",
    condition: "Good",
    location: "",
    images: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        images: form.images ? form.images.split(",").map((s) => s.trim()) : [],
      };
      const { data } = await api.post("/items", payload);
      navigate(`/items/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create listing");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">List an item for sale</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white border border-gray-200 rounded-xl p-6">
        {error && <p className="text-red-600 text-sm bg-red-50 p-2 rounded-lg">{error}</p>}

        <div>
          <label className="text-sm font-medium">Title</label>
          <input required value={form.title} onChange={(e) => update("title", e.target.value)}
            className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
        </div>

        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea required rows={4} value={form.description} onChange={(e) => update("description", e.target.value)}
            className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Price (₹)</label>
            <input required type="number" min="0" value={form.price} onChange={(e) => update("price", e.target.value)}
              className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium">Category</label>
            <select value={form.category} onChange={(e) => update("category", e.target.value)}
              className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm">
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Condition</label>
            <select value={form.condition} onChange={(e) => update("condition", e.target.value)}
              className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm">
              {conditions.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Location / Hostel</label>
            <input value={form.location} onChange={(e) => update("location", e.target.value)}
              className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Image URLs (comma-separated)</label>
          <input value={form.images} onChange={(e) => update("images", e.target.value)}
            placeholder="https://.../img1.jpg, https://.../img2.jpg"
            className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
        </div>

        <button disabled={submitting} type="submit"
          className="w-full bg-brand-500 hover:bg-brand-600 text-white font-medium py-2.5 rounded-lg disabled:opacity-60">
          {submitting ? "Posting..." : "Post Listing"}
        </button>
      </form>
    </div>
  );
};

export default CreateItem;
