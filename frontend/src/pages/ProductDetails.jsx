import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart`);
  };

  const addToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find((item) => item._id === product._id);

    if (exists) {
      alert("Product already in wishlist");
      return;
    }

    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${product.name} added to wishlist`);
  };

  if (!product) {
    return (
      <div className="page">
        <h2>Loading product...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-content">
          <span className="category-pill">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="rating large-rating">⭐⭐⭐⭐☆</div>

          <p>{product.description}</p>

          <h2 className="price">₹ {product.price}</h2>

          <div className="details-meta">
            <p><b>Stock Available:</b> {product.stock}</p>
            <p><b>Delivery:</b> Free delivery within 3-5 days</p>
            <p><b>Payment:</b> Cash on Delivery, UPI, Cards</p>
          </div>

          <button onClick={addToCart}>Add to Cart</button>

          <button
            onClick={addToWishlist}
            style={{ background: "#ec4899", marginLeft: "10px" }}
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;