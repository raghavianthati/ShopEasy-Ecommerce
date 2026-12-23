import { useEffect, useState } from "react";

function Admin() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: ""
  });

  const fetchProducts = async () => {
    const response = await fetch("http://localhost:5000/api/products");
    const data = await response.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/add-product",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...product,
            price: Number(product.price)
          })
        }
      );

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
      alert("Error: " + error.message);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/delete-product/${id}`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      alert("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="cart-container">
      <h1>Admin Dashboard</h1>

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
    </div>
  );
}

export default Admin;