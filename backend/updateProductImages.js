
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

async function updateImages() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected!");

    await Product.updateOne(
      { title: "Wireless Headphones" },
      {
        $set: {
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30d?w=500"
        }
      }
    );

    await Product.updateOne(
      { title: "Smart Watch" },
      {
        $set: {
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        }
      }
    );

    await Product.updateOne(
      { title: "Laptop Backpack" },
      {
        $set: {
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
        }
      }
    );

    console.log("Product images updated successfully!");

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

updateImages();
