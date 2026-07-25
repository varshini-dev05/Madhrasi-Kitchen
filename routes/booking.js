const express = require("express");
const Booking = require("../models/Booking");

const router = express.Router();

// ✅ Debug route to confirm booking API is working
router.get("/test", (req, res) => {
  res.json({ message: "✅ Booking route works!" });
});

// Create booking (Book Table form)
router.post("/", async (req, res) => {
  try {
    const { name, phone, email, persons, date } = req.body;

    if (!name || !phone || !email || !persons || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const booking = new Booking({ name, phone, email, persons, date });
    await booking.save();

    res.json({ message: "Table booked successfully", booking });
  } catch (err) {
    res.status(500).json({ message: "Booking failed", error: err.message });
  }
});

// Get all bookings (for admin dashboard)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
});

module.exports = router;