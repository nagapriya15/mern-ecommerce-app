import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
  });

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const fetchOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addOrUpdateProduct = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/products/${editId}`, formData);
      alert("Product updated successfully");
      setEditId(null);
    } else {
      await API.post("/products", formData);
      alert("Product added successfully");
    }

    setFormData({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      stock: "",
    });

    fetchProducts();
  };

  const editProduct = (product) => {
    setEditId(product._id);

    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      stock: product.stock,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditId(null);

    setFormData({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      stock: "",
    });
  };

  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`);
    alert("Product deleted");
    fetchProducts();
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
    <div className="page">
      <h1>Admin Dashboard</h1>

      <div className="form-box">
        <h2>{editId ? "Edit Product" : "Add Product"}</h2>

        <form onSubmit={addOrUpdateProduct}>
          <input
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId ? "Update Product" : "Add Product"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={cancelEdit}
              style={{ background: "#64748b", marginLeft: "10px" }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <h2>Customer Orders</h2>

      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        orders.map((order) => (
          <div className="card" key={order.id}>
            <h3>Order ID: {order.id}</h3>
            <p>
              <b>Date:</b> {order.date}
            </p>
            <p>
              <b>Total Amount:</b> ₹ {order.totalAmount}
            </p>
            <p>
              <b>Status:</b>{" "}
              <span className="status-badge">{order.status}</span>
            </p>

            <select
              value={order.status}
              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
            >
              <option value="Order Placed">Order Placed</option>
              <option value="Packed">Packed</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>

            <h4>Delivery Address</h4>
            <p>
              {order.address.fullName}, {order.address.houseNo},{" "}
              {order.address.street}, {order.address.city},{" "}
              {order.address.state} - {order.address.pincode}
            </p>
            <p>
              <b>Phone:</b> {order.address.phone}
            </p>

            <h4>Products Ordered</h4>
            {order.items.map((item, index) => (
              <p key={index}>
                {item.name} - ₹ {item.price}
              </p>
            ))}
          </div>
        ))
      )}

      <h2>Manage Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            <div className="product-image-box">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">
              <span className="category-pill">{product.category}</span>

              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p className="price">₹ {product.price}</p>
              <p>Stock: {product.stock}</p>

              <button onClick={() => editProduct(product)}>Edit</button>

              <button
                onClick={() => deleteProduct(product._id)}
                style={{ background: "#ef4444", marginLeft: "10px" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;