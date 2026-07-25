const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();
const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== MongoDB Connection =====
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ DB Error:", err));

// ===== API Routes (must come before static files) =====
app.use("/api/admin", require("./routes/admin"));     // 👈 admin login/register
app.use("/api/orders", require("./routes/order"));    // 👈 customer orders
app.use("/api/menu", require("./routes/menu"));       // 👈 menu items
app.use("/api/bookings", require("./routes/booking"));// 👈 table booking
app.use("/api/users", require("./routes/user"));      // 👈 user register/login

// ===== Serve Frontend (static HTML, CSS, JS) =====
app.use(express.static(path.join(__dirname, "public")));

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});