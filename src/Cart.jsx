
import { useState } from "react";
import { useCart } from "./context/CartContext";

function Cart() {
  const { cart, setCart } = useCart();
  const [loading, setLoading] = useState(false);

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const updateQuantity = (id, change) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const customerName = prompt("Enter your name:");
    if (!customerName) return;

    const email = prompt("Enter your email:");
    if (!email) return;

    const address = prompt("Enter your delivery address:");
    if (!address) return;

    const orderData = {
      customerName,
      email,
      address,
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
        `${import.meta.env.VITE_API_URL}/api/orders/add`,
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

      setCart([]);
    } catch (error) {
      console.error("Order error:", error);
      alert(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="cart" className="cart-container">
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <h3>{item.title}</h3>

              <p>Price: ₹{item.price}</p>

              <div>
                <button onClick={() => updateQuantity(item.id, -1)}>
                  -
                </button>

                <span> {item.quantity} </span>

                <button onClick={() => updateQuantity(item.id, 1)}>
                  +
                </button>
              </div>

              <p>
                Subtotal: ₹{item.price * item.quantity}
              </p>

              <button onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹{totalAmount.toFixed(2)}</h3>

          <button onClick={placeOrder} disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
