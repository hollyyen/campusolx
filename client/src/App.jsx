import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import AuthSuccess from "./pages/AuthSuccess";
import ItemDetail from "./pages/ItemDetail";
import CreateItem from "./pages/CreateItem";
import MyTransactions from "./pages/MyTransactions";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/auth/success" element={<AuthSuccess />} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="/create" element={<ProtectedRoute><CreateItem /></ProtectedRoute>} />
        <Route path="/transactions" element={<ProtectedRoute><MyTransactions /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;
