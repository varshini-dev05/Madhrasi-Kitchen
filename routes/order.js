const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// ✅ Test route
router.get("/test", (req, res) => {
  res.json({ message: "Orders API works" });
});

// ✅ Place order
router.post("/", async (req, res) => {
  try {
    const { items, totalPrice, address } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let customerName = "Guest";
    let customerEmail = "";

    // 👇 check if user is logged in
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      try {
        const jwt = require("jsonwebtoken");
        const User = require("../models/user");
        const decoded = jwt.verify(token, "MY_SECRET");
        const user = await User.findById(decoded.id);
        if (user) {
          customerName = user.name;
          customerEmail = user.email;
        }
      } catch (err) {
        console.warn("Token invalid:", err.message);
      }
    }

    const order = new Order({
      items,
      totalPrice,
      address,
      customerName,
      customerEmail // 👈 NEW
    });

    await order.save();
    res.json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ message: "Order failed", error: err.message });
  }
});

// ✅ Get all orders (for admin dashboard)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders", error: err.message });
  }
});

// ✅ Update order status (for admin dashboard)
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order updated", order: updated });
  } catch (err) {
    res.status(500).json({ message: "Failed to update order", error: err.message });
  }
});

module.exports = router;