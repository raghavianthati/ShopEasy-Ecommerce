
import { useEffect, useState } from "react";

function Orders() {
  const API = import.meta.env.VITE_API_URL;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(`${API}/api/orders`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load orders.");
        }

        if (!Array.isArray(data)) {
          throw new Error("Invalid orders response.");
        }

        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [API]);

  const cancelOrder = async (id) => {
    try {
      const response = await fetch(
        `${API}/api/orders/cancel/${id}`,
        { method: "PUT" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to cancel order.");
      }

      alert("Order cancelled successfully!");

      setOrders((previousOrders) =>
        previousOrders.map((item) =>
          item._id === id ? data.order : item
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return <h2>Loading orders...</h2>;
  }

  return (
    <div className="orders-container" id="orders">
      <h1>My Orders</h1>

      {error ? (
        <p>{error}</p>
      ) : orders.length === 0 ? (
        <h3>No orders found.</h3>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="order-card">
            <h3>Order ID: {order._id}</h3>

            <p>Customer: {order.customerName}</p>
            <p>Email: {order.email}</p>
            <p>Address: {order.address}</p>

            <p>
              Order Status: <strong>{order.status || "Pending"}</strong>
            </p>

            {(order.status || "Pending") === "Pending" && (
              <button onClick={() => cancelOrder(order._id)}>
                Cancel Order
              </button>
            )}

            <h4>Products:</h4>

            {(Array.isArray(order.products) ? order.products : []).map(
              (product, index) => (
                <p key={index}>
                  {product.title} - ₹{product.price} × {product.quantity}
                </p>
              )
            )}

            <h3>Total: ₹{order.totalAmount}</h3>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
