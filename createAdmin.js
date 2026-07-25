const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

dotenv.config();

const Admin = require("./models/Admin");

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    const username = "admin";       // your admin username
    const password = "admin123";    // your admin password

    const existing = await Admin.findOne({ username });
    if (existing) {
      console.log("⚠️ Admin already exists:", existing.username);
      process.exit();
    }

    const hashed = await bcrypt.hash(password, 10);
    const admin = new Admin({ username, password: hashed });
    await admin.save();

    console.log("✅ Admin created successfully:", username);
    process.exit();
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
}

createAdmin();