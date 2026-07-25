const express = require("express");
const bcrypt = require("bcryptjs");     // encrypt password
const jwt = require("jsonwebtoken");   // login token
const User = require("../models/user");

const router = express.Router();
const SECRET_KEY = "MY_SECRET"; // later move to .env

// SIGNUP
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // if user already exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User already exists" });

    // encrypt password
    const hashed = await bcrypt.hash(password, 10);

    // save user
    const newUser = new User({ name, email, password: hashed });
    await newUser.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // generate token
    const token = jwt.sign({ id: user._id }, SECRET_KEY, { expiresIn: "1h" });

    // ✅ send back user info too
    res.json({
      message: "Login successful",
      token,
      name: user.name,
      email: user.email
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
});

module.exports = router;