import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import AdminDashboard from "./pages/AdminDashboard";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      {user && <Navbar />}

      <Routes>
        <Route
          path="/"
          element={
            user ? user.role === "admin" ? <Navigate to="/admin" /> : <Home />
            : <Navigate to="/login" />
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/products" element={<ProtectedRoute allowedRole="user"><Products /></ProtectedRoute>} />
        <Route path="/products/:id" element={<ProtectedRoute allowedRole="user"><ProductDetails /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute allowedRole="user"><Cart /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute allowedRole="user"><Checkout /></ProtectedRoute>} />
        <Route path="/success" element={<ProtectedRoute allowedRole="user"><OrderSuccess /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute allowedRole="user"><Orders /></ProtectedRoute>} />
        <Route path="/wishlist" element={<ProtectedRoute allowedRole="user"><Wishlist /></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
      </Routes>

      {user && <Footer />}
    </>
  );
}

export default App;