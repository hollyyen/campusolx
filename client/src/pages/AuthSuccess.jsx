import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Backend redirects here after setting the httpOnly auth cookie via Google OAuth
const AuthSuccess = () => {
  const { refetch } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    refetch().then(() => navigate("/"));
  }, []);

  return <div className="p-10 text-center text-gray-500">Signing you in...</div>;
};

export default AuthSuccess;
