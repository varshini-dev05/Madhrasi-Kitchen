const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  items: [
    {
      menuItem: String,
      quantity: Number
    }
  ],
  totalPrice: Number,
  address: String,
  customerName: { type: String, default: "Guest" },
  customerEmail: { type: String, default: "" }, // 👈 NEW
  status: { type: String, default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);