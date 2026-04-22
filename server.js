// server.js
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const bcrypt = require("bcryptjs");
const session = require("express-session");

// Models
const User = require("./models/userModel");
const Booking = require("./models/bookingModel");

const app = express();
const PORT = 3000;

// ------------------ Middleware ------------------ //
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "hercycle_secret_key",
    resave: false,
    saveUninitialized: true,
  })
);

// ------------------ MongoDB Connection ------------------ //
mongoose
  .connect("mongodb://127.0.0.1:27017/hercle", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ------------------ HTML Routes ------------------ //
// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "home.html"));
});

// Login page
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "finallogin.html"));
});

// ------------------ User Routes ------------------ //
// Signup
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body; // must be 'username'

    if (!username || !email || !password) {
      return res.json({ success: false, msg: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.json({ success: false, msg: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.json({ success: true, msg: "Signup successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.json({ success: false, msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ success: false, msg: "Incorrect password" });

    req.session.user = user;
    res.json({ success: true, name: user.name });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// ------------------ Booking Routes ------------------ //
// Create a booking
app.post("/api/bookings", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: "Booking stored successfully!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to store booking data" });
  }
});

// Get all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// ------------------ Start Server ------------------ //
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
