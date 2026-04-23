const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/orders", require("./routes/orderRoutes"));

// DB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// Server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/chat", require("./routes/chatRoutes"));