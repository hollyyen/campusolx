import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const ItemDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await api.get(`/items/${id}`);
    setItem(data);
  };

  useEffect(() => { load(); }, [id]);

  const handleBuy = async () => {
    if (!user) return navigate("/login");
    try {
      await api.post("/transactions", { itemId: item._id });
      setMsg("Purchase requested! The seller has been notified. Check My Transactions.");
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this listing?")) return;
    await api.delete(`/items/${item._id}`);
    navigate("/");
  };

  if (!item) return <p className="p-10 text-center text-gray-500">Loading...</p>;

  const isOwner = user && item.seller._id === user._id;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
      <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
        {item.images?.[0] ? (
          <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
        )}
      </div>

      <div>
        <h1 className="text-2xl font-bold">{item.title}</h1>
        <p className="text-brand-600 text-2xl font-bold mt-1">₹{item.price}</p>
        <p className="text-sm text-gray-500 mt-1">{item.category} · {item.condition} · {item.status}</p>
        <p className="mt-4 text-gray-700 whitespace-pre-line">{item.description}</p>

        <div className="mt-6 p-4 bg-white border border-gray-200 rounded-xl">
          <p className="text-sm font-medium">Seller</p>
          <p className="text-sm text-gray-600">{item.seller.name} ({item.seller.email})</p>
          {item.seller.hostel && <p className="text-sm text-gray-500">Hostel: {item.seller.hostel}</p>}
        </div>

        {msg && <p className="mt-4 text-sm bg-brand-50 text-brand-700 p-3 rounded-lg">{msg}</p>}

        <div className="mt-6 flex gap-3">
          {isOwner ? (
            <button onClick={handleDelete} className="px-4 py-2 rounded-lg border border-red-300 text-red-600 text-sm font-medium">
              Delete Listing
            </button>
          ) : (
            item.status === "available" && (
              <button onClick={handleBuy} className="px-6 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white font-medium">
                Request to Buy
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
