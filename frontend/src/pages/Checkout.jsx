import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    houseNo: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const isEmpty = Object.values(address).some(
      (value) => value.trim() === ""
    );

    if (isEmpty) {
      alert("Please fill all address details");
      return;
    }

    const totalAmount = cart.reduce(
      (total, item) => total + item.price,
      0
    );

    const newOrder = {
      id: Date.now(),
      items: cart,
      address,
      paymentMethod,
      totalAmount,
      status: "Order Placed",
      date: new Date().toLocaleString(),
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    navigate("/success");
  };

  return (
    <div className="form-box">
      <h1>Checkout</h1>

      <input
        name="fullName"
        placeholder="Full Name"
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone Number"
        onChange={handleChange}
      />

      <input
        name="houseNo"
        placeholder="House No / Flat No"
        onChange={handleChange}
      />

      <input
        name="street"
        placeholder="Street / Area"
        onChange={handleChange}
      />

      <input
        name="city"
        placeholder="City"
        onChange={handleChange}
      />

      <input
        name="state"
        placeholder="State"
        onChange={handleChange}
      />

      <input
        name="pincode"
        placeholder="Pincode"
        onChange={handleChange}
      />

      <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        <option>Cash on Delivery</option>
        <option>UPI</option>
        <option>Credit Card</option>
        <option>Debit Card</option>
      </select>

      <button onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;