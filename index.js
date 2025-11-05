const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");
const users = require("./Mock-Data.json");
const PORT = 3000;
const mongoose = require("mongoose");

const app = express();

//Schema
const userSchema = new mongoose.Schema({
  first_name:{
    type: String,
    required: true
  },
  last_name:{
    type: String,
    required: true
  },
  email:{
    type: String,
    required: true
  },
  gender:{
    type: String,
    required: true
  },
  job_title:{
    type: String,
    required: true
  }
})

//Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/userDB")

const User = mongoose.model("User", userSchema);

// Middleware
app.use(cors());
app.use(bodyParser.json()); // Parse JSON request bodies

// Helper function to save users to the file
const saveUsersToFile = () => {
  fs.writeFileSync(
    path.join(__dirname, "MOCK-DATA.json"),
    JSON.stringify(users, null, 2),
    "utf-8"
  );
};

// GET all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find(); // Fetch all users from MongoDB
    return res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// GET user by ID
app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id); // Find user by MongoDB ID
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json(user);
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// POST - Add a new user
app.post("/api/users/add", async (req, res) => {
  const { first_name, last_name, email, gender, job_title } = req.body;

  // Validate required fields
  if (!first_name || !last_name || !email || !gender || !job_title) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const newUser = new User({
      first_name,
      last_name,
      email,
      gender,
      job_title,
    });

    const savedUser = await newUser.save(); // Save user to MongoDB
    return res.status(201).json({ message: "User added successfully", user: savedUser });
  } catch (error) {
    console.error("Error adding user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// PUT - Update user by ID
app.put("/api/users/:id", async (req, res) => {
  const { first_name, last_name, email, gender, job_title } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, // Find user by MongoDB ID
      { first_name, last_name, email, gender, job_title }, // Update fields
      { new: true, runValidators: true } // Return updated document and validate
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "User updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Error updating user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// DELETE - Remove user by ID
app.delete("/api/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id); // Delete user by MongoDB ID
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "User deleted successfully", user: deletedUser });
  } catch (error) {
    console.error("Error deleting user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
