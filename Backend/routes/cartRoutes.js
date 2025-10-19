import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import Cart from "/models/Cart.js";

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  let cart = await Cart.findOne({ user: req.userId }).populate("items.product");
  if (!cart) cart = await Cart.create({ user: req.userId, items: [] });
  res.json(cart);
});

router.post("/add", authMiddleware, async (req, res) => {
  const { productId, quantity } = req.body;
  let cart = await Cart.findOne({ user: req.userId });
  if (!cart) cart = await Cart.create({ user: req.userId, items: [] });

  const itemIndex = cart.items.findIndex(i => i.product.toString() === productId);
  if (itemIndex >= 0) {
    cart.items[itemIndex].quantity += quantity || 1;
  } else {
    cart.items.push({ product: productId, quantity: quantity || 1 });
  }
  await cart.save();
  res.json(cart);
});

router.delete("/remove/:productId", authMiddleware, async (req, res) => {
  const { productId } = req.params;
  const cart = await Cart.findOne({ user: req.userId });
  cart.items = cart.items.filter(i => i.product.toString() !== productId);
  await cart.save();
  res.json(cart);
});

export default router;
