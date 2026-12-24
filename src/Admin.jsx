
import { useEffect, useState } from "react";

function Admin() {
    const API = import.meta.env.VITE_API_URL;

  const [token, setToken] = useState(
    localStorage.getItem("adminToken") || ""
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });

  const fetchProducts = async () => {
    const response = await fetch(`${API}/api/products`);
    const data = await response.json();
    setProducts(data);
  };

  const fetchOrders = async () => {
    const response = await fetch(`${API}/api/orders`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.status === 401) {
      logout();
      return;
    }

    const data = await response.json();
    if (response.ok) setOrders(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/api/auth/admin-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      localStorage.setItem("adminToken", data.token);
      setToken(data.token);
      setPassword("");
      alert("Admin login successful!");
    } catch (error) {
      alert(error.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
    setOrders([]);
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/api/admin/add-product`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...product,
          price: Number(product.price)
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      alert("Product added successfully!");

      setProduct({
        title: "",
        price: "",
        description: "",
        category: "",
        image: ""
      });

      fetchProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const response = await fetch(
        `${API}/api/admin/delete-product/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      alert("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/api/orders/status/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      alert("Order status updated!");
      fetchOrders();
    } catch (error) {
      alert(error.message);
    }
  };

  if (!token) {
    return (
      <div className="cart-container">
        <h1>Admin Login</h1>

        <form onSubmit={handleLogin}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Admin Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <h2>Add New Product</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Product Name"
          value={product.title} onChange={handleChange} required />

        <input name="price" type="number" min="0.01" step="0.01"
          placeholder="Product Price"
          value={product.price} onChange={handleChange} required />

        <textarea name="description" placeholder="Description"
          value={product.description} onChange={handleChange} required />

        <input name="category" placeholder="Category"
          value={product.category} onChange={handleChange} required />

        <input name="image" type="url" placeholder="Image URL"
          value={product.image} onChange={handleChange} required />

        <button type="submit">Add Product</button>
      </form>

      <hr />

      <h2>Manage Products</h2>

      {products.map((item) => (
        <div key={item._id} className="product-card">
          <h3>{item.title}</h3>
          <p>Price: ₹{item.price}</p>
          <button onClick={() => deleteProduct(item._id)}>
            Delete Product
          </button>
        </div>
      ))}

      <hr />

      <h2>Manage Orders</h2>

      {orders.length === 0 ? (
        <p>No orders available.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="product-card">
            <h3>Order ID: {order._id}</h3>
            <p>Customer: {order.customerName}</p>
            <p>Email: {order.email}</p>
            <p>Total: ₹{order.totalAmount}</p>
            <p>Current Status: {order.status}</p>

            <select
              value={order.status}
              onChange={(e) =>
                updateOrderStatus(order._id, e.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;
