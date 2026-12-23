
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  {
    title: "Wireless Headphones",
    price: 1499,
    description: "High quality wireless headphones",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61CGHv6kmWL._AC_UX679_.jpg"
  },
  {
    title: "Smart Watch",
    price: 2499,
    description: "Stylish smart watch",
    category: "electronics",
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg"
  {
    title: "Laptop Backpack",
    price: 999,
    description: "Durable laptop backpack",
    category: "bags",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
  }
];

async function addProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected!");

    await Product.insertMany(products);
    console.log("Products added successfully!");

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addProducts();
