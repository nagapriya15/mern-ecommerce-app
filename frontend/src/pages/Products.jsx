import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page">
      <div className="products-header">
        <div>
          <h1>Explore Products</h1>
          <p>Find the best gadgets, fashion, audio devices and accessories.</p>
        </div>
      </div>

      <div className="filter-box">
        <input
          type="text"
          placeholder="Search product or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <div className="product-image-box">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-info">
                <span className="category-pill">{product.category}</span>

                <h2>{product.name}</h2>

                <div className="rating">⭐⭐⭐⭐☆</div>

                <p>{product.description}</p>

                <div className="product-bottom">
                  <p className="price">₹ {product.price}</p>

                  <Link to={`/products/${product._id}`}>
                    <button>View Details</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;