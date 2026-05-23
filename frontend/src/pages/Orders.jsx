import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <div className="page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        orders.map((order) => (
          <div className="card" key={order.id}>
            <h2>Order ID: {order.id}</h2>
            <p><b>Date:</b> {order.date}</p>
            <p><b>Status:</b> {order.status}</p>
            <p><b>Total:</b> ₹ {order.totalAmount}</p>

            <h3>Delivery Address</h3>
            <p>
              {order.address.fullName}, {order.address.houseNo}, {order.address.street},
              {order.address.city}, {order.address.state} - {order.address.pincode}
            </p>
            <p><b>Phone:</b> {order.address.phone}</p>

            <h3>Products</h3>
            {order.items.map((item, index) => (
              <p key={index}>
                {item.name} - ₹ {item.price}
              </p>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;