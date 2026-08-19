import { Link } from "react-router-dom";

const statusColors = {
  available: "bg-green-100 text-green-700",
  reserved: "bg-yellow-100 text-yellow-700",
  sold: "bg-gray-200 text-gray-600",
};

const ItemCard = ({ item }) => {
  return (
    <Link
      to={`/items/${item._id}`}
      className="block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-square bg-gray-100 relative">
        {item.images?.[0] ? (
          <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No image
          </div>
        )}
        <span
          className={`absolute top-2 left-2 text-xs font-medium px-2 py-1 rounded-full ${statusColors[item.status]}`}
        >
          {item.status}
        </span>
      </div>
      <div className="p-3">
        <p className="font-semibold text-gray-900 truncate">{item.title}</p>
        <p className="text-brand-600 font-bold">₹{item.price}</p>
        <p className="text-xs text-gray-500 mt-1">{item.category} · {item.condition}</p>
        <p className="text-xs text-gray-400 mt-1">Seller: {item.seller?.name}</p>
      </div>
    </Link>
  );
};

export default ItemCard;
