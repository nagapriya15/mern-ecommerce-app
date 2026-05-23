import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="success-page">
      <div className="success-card">
        <h1>✅ Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with ShopEase.
          Your order has been placed successfully.
        </p>

        <Link to="/orders">
          <button>View My Orders</button>
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;