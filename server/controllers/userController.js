
import Signup from "../models/userModel.js";

export const createUser = async (req, res) => {
  try {
    const { email, username,  clerkId } = req.body;

    const existingUser = await Signup.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new Signup({
      email,
      username,
      clerkId
    });
console.log("New user created:", newUser);
    await newUser.save();
    res.status(201).json({ message: "User created successfully", user: newUser });

  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};



export const signInUser = async (req, res) => {
  try {
    const { email, clerkId } = req.body; 
    // Validate required fields
    if (!email || !clerkId) {
      return res.status(400).json({ message: "Email and clerkUserId are required" });
    }

    // Find user by email and clerkUserId
    const user = await Signup.findOne({ email, clerkId });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "Sign-in successful", user });
  } catch (err) {
    console.error("Error signing in user:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};