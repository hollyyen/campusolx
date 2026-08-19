import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, loginWithGoogle, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-10 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-brand-600">
          Campus<span className="text-gray-900">OLX</span>
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/create" className="text-sm font-medium text-brand-600 hover:underline">
                + Sell Item
              </Link>
              <Link to="/transactions" className="text-sm text-gray-600 hover:text-gray-900">
                My Transactions
              </Link>
              <Link to="/profile" className="flex items-center gap-2">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm">
                    {user.name?.[0]}
                  </div>
                )}
              </Link>
              <button
                onClick={logout}
                className="text-sm text-gray-500 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={loginWithGoogle}
              className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
            >
              Sign in with Google
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
