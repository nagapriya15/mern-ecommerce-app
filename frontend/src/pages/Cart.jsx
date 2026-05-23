import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const updatedCart = [];

    cart.forEach((item) => {
      const existingItem = updatedCart.find(
        (product) => product._id === item._id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        updatedCart.push({ ...item, quantity: 1 });
      }
    });

    setCartItems(updatedCart);
  }, []);

  const updateCartStorage = (updatedCart) => {
    setCartItems(updatedCart);

    const expandedCart = [];

    updatedCart.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        expandedCart.push(item);
      }
    });

    localStorage.setItem("cart", JSON.stringify(expandedCart));
  };

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item._id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCartStorage(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCartStorage(updatedCart);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="page">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="products-grid">
            {cartItems.map((item) => (
              <div className="card" key={item._id}>
                <img src={item.image} alt={item.name} />

                <h2>{item.name}</h2>

                <p>{item.description}</p>

                <p className="price">
                  ₹ {item.price * item.quantity}
                </p>

                <div className="quantity-box">
                  <button
                    onClick={() => decreaseQuantity(item._id)}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item._id)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total Amount: ₹ {totalPrice}</h2>

            <Link to="/checkout">
              <button>Proceed to Checkout</button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;