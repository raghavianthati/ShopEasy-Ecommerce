
import { useState } from "react";
import { useCart } from "./context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    // Check empty cart
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Validate customer name
    if (customerName.trim().length < 2) {
      alert("Please enter a valid customer name.");
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }

    // Validate address
    if (address.trim().length < 10) {
      alert("Please enter a complete delivery address (at least 10 characters).");
      return;
    }

    const orderData = {
      customerName: customerName.trim(),
      email: email.trim(),
      address: address.trim(),
      products: cart.map((item) => ({
        productId: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      totalAmount
    };

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/orders/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(orderData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order failed");
      }

      alert("Order placed successfully!");

      clearCart();
      setCustomerName("");
      setEmail("");
      setAddress("");

    } catch (error) {
      console.error("Order error:", error);
      alert("Order failed: " + error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-container" id="cart">
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <h3>{item.title}</h3>
              <p>Price: ₹{item.price}</p>

              <button onClick={() => decreaseQuantity(item.id)}>
                -
              </button>

              <span> {item.quantity} </span>

              <button onClick={() => increaseQuantity(item.id)}>
                +
              </button>

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <h3>Total Amount: ₹{totalAmount}</h3>

          <hr />

          <h2>Checkout Details</h2>

          <form onSubmit={handlePlaceOrder}>
            <div>
              <label>Customer Name</label>
              <br />
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>

            <br />

            <div>
              <label>Email Address</label>
              <br />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <br />

            <div>
              <label>Delivery Address</label>
              <br />
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your complete address"
                required
              />
            </div>

            <br />

            <button type="submit" disabled={loading}>
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default Cart;
