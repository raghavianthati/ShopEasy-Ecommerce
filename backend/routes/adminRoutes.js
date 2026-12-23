
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const verifyAdmin = require("../middleware/authMiddleware");

// Add Product
router.post("/add-product", verifyAdmin, async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();

    res.status(201).json({
      message: "Product added successfully!",
      product: savedProduct
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete Product
router.delete("/delete-product/:id", verifyAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({ message: "Product deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
