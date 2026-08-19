import { useAuth } from "../context/AuthContext";
import { useSearchParams } from "react-router-dom";

const Login = () => {
  const { loginWithGoogle } = useAuth();
  const [params] = useSearchParams();
  const error = params.get("error");

  return (
    <div className="max-w-md mx-auto mt-20 bg-white border border-gray-200 rounded-xl p-8 text-center space-y-4">
      <h1 className="text-2xl font-bold">Welcome to CampusOLX</h1>
      <p className="text-gray-500 text-sm">
        Buy and sell with verified students on campus. Sign in with your college Google account to continue.
      </p>
      {error === "unauthorized_email" && (
        <p className="text-red-600 text-sm bg-red-50 p-2 rounded-lg">
          That Google account isn't a recognized campus email. Please use your college email.
        </p>
      )}
      <button
        onClick={loginWithGoogle}
        className="w-full bg-brand-500 hover:bg-brand-600 text-white font-medium py-2.5 rounded-lg"
      >
        Sign in with Google
      </button>
    </div>
  );
};

export default Login;
