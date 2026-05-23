import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav>
      <Link to="/">ShopEase</Link>

      {user?.role === "user" && (
        <>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">My Orders</Link>
        </>
      )}

      {user?.role === "admin" && (
        <Link to="/admin">Admin Dashboard</Link>
      )}

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;