
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <h2 className="logo">ShopEasy</h2>

      <div className="nav-links">
        <a href="/">Home</a>

        <a href="#products">Products</a>

        <a href="#cart">
          Cart ({cartCount})
        </a>

        <a href="#orders">
          My Orders
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
