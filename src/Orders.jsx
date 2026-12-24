
import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/orders`)
      .then((response) => response.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching orders:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading orders...</h2>;
  }

  return (
    <div className="orders-container" id="orders">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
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
  <button
    onClick={async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/orders/cancel/${order._id}`,
          { method: "PUT" }
        );

        const data = await response.json();

        if (response.ok) {
          alert("Order cancelled successfully!");
          setOrders((previousOrders) =>
            previousOrders.map((item) =>
              item._id === order._id ? data.order : item
            )
          );
        } else {
          alert(data.message);
        }
      } catch (error) {
        alert("Unable to cancel order.");
      }
    }}
  >
    Cancel Order
  </button>
)}
            <h4>Products:</h4>

            {order.products.map((product, index) => (
              <p key={index}>
                {product.title} - ₹{product.price} × {product.quantity}
              </p>
            ))}

            <h3>Total: ₹{order.totalAmount}</h3>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
