import { useEffect, useState } from "react";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(savedWishlist);
  }, []);

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item._id !== id);
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  const moveToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    removeFromWishlist(product._id);
    alert("Moved to cart");
  };

  return (
    <div className="page">
      <h1>My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>No wishlist items yet.</p>
      ) : (
        <div className="products-grid">
          {wishlist.map((item) => (
            <div className="product-card" key={item._id}>
              <div className="product-image-box">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="product-info">
                <span className="category-pill">{item.category}</span>

                <h2>{item.name}</h2>

                <p>{item.description}</p>

                <p className="price">₹ {item.price}</p>

                <button onClick={() => moveToCart(item)}>
                  Move to Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(item._id)}
                  style={{ background: "#ef4444", marginLeft: "10px" }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;