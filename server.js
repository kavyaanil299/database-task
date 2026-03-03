// Import required packages
const express = require("express");
const mongoose = require("mongoose");

// Create express app
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Import routes
const postRoutes = require("./routes/postRoutes");
app.use("/", postRoutes);

// Connect to MongoDB
mongoose.connect("mongodb+srv://kavyaanil299_db_user:nij2ZMcZchLRpAhj@cluster0.f5rzytt.mongodb.net/")
.then(() => console.log("MongoDB Connected Successfully"))
.catch((err) => console.log("Connection Error:", err));

// Server running
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});