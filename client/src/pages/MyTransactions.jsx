import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const statusColors = {
  requested: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-gray-200 text-gray-600",
};

const MyTransactions = () => {
  const { user } = useAuth();
  const [txs, setTxs] = useState([]);

  const load = async () => {
    const { data } = await api.get("/transactions");
    setTxs(data);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/transactions/${id}`, { status });
    load();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Transactions</h1>
      <div className="space-y-3">
        {txs.length === 0 && <p className="text-gray-500">No transactions yet.</p>}
        {txs.map((tx) => {
          const isSeller = tx.seller._id === user._id;
          return (
            <div key={tx._id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{tx.item?.title}</p>
                <p className="text-sm text-gray-500">
                  ₹{tx.priceAtSale} · {isSeller ? `Buyer: ${tx.buyer.name}` : `Seller: ${tx.seller.name}`}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusColors[tx.status]}`}>
                  {tx.status}
                </span>
                {isSeller && tx.status === "requested" && (
                  <button onClick={() => updateStatus(tx._id, "confirmed")}
                    className="text-xs font-medium text-brand-600 hover:underline">Confirm</button>
                )}
                {isSeller && tx.status === "confirmed" && (
                  <button onClick={() => updateStatus(tx._id, "completed")}
                    className="text-xs font-medium text-green-600 hover:underline">Mark Completed</button>
                )}
                {tx.status !== "completed" && tx.status !== "cancelled" && (
                  <button onClick={() => updateStatus(tx._id, "cancelled")}
                    className="text-xs font-medium text-red-500 hover:underline">Cancel</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyTransactions;
