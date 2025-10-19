import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// Get all products (optionally filter by category or subcategory)
router.get("/", async (req, res) => {
  try {
    const { category, subcategory } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create product (admin)
router.post("/", async (req, res) => {
  try {
    const { name, price, category } = req.body;
    if (!name || !price || !category) return res.status(400).json({ msg: "name, price and category are required" });
    const p = await Product.create(req.body);
    res.status(201).json(p);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;
