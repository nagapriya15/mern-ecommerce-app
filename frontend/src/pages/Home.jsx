import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page">
      <div className="hero">
        <h1>Welcome to E-Commerce Store</h1>
        <p>Shop mobiles, gadgets, accessories and more at best prices.</p>

        <Link to="/products">
          <button>Shop Now</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;