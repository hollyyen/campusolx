import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ItemCard from "../components/ItemCard";

const Profile = () => {
  const { user } = useAuth();
  const [myItems, setMyItems] = useState([]);

  useEffect(() => {
    api.get("/items/mine").then(({ data }) => setMyItems(data));
  }, []);

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center gap-4">
        {user.avatar ? (
          <img src={user.avatar} className="w-16 h-16 rounded-full" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-brand-500 text-white flex items-center justify-center text-xl">
            {user.name?.[0]}
          </div>
        )}
        <div>
          <h1 className="text-xl font-bold">{user.name}</h1>
          <p className="text-gray-500 text-sm">{user.email}</p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">My Listings ({myItems.length})</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {myItems.map((item) => (
            <ItemCard key={item._id} item={{ ...item, seller: user }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
