import { useEffect, useState } from "react";
import api from "../api/axios";
import ItemCard from "../components/ItemCard";
import SearchFilterBar from "../components/SearchFilterBar";

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const fetchItems = async () => {
        setLoading(true);
        try {
          const params = Object.fromEntries(
            Object.entries(filters).filter(([, v]) => v !== "")
          );
          const { data } = await api.get("/items", { params });
          setItems(data.items);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchItems();
    }, 300); // debounce search input

    return () => clearTimeout(timer);
  }, [filters]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <SearchFilterBar filters={filters} setFilters={setFilters} />

      {loading ? (
        <p className="text-gray-500 text-center py-10">Loading listings...</p>
      ) : items.length === 0 ? (
        <p className="text-gray-500 text-center py-10">No items found. Try a different search.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <ItemCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
