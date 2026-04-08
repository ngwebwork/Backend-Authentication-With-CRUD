import { User } from "../models/users_models.js";
import bcrypt from "bcrypt";

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //Validation
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All field are required",
      });
    }
    // Existing users
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({
        message: "User already exist!",
      });
    } 
    // Creating a user
    const user = await User.create({
      username,
      email: email.toLowerCase(),
      password,
      loggedIn: false,
    });
    res.status(201).json({
      message: "USER REGISTERED SUCCESSFULLY!",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error from the server",
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    // Checking for existing users
    const { email, password } = req.body;
    const user = await User.findOne({
      email: email.toLowerCase(),
    });
    // If User doesent exist
    if (!user) {
      return res.status(400).json({
        message: `Could not find user ${user.email}`,
      });
    }

    // Comparing the user password
    const isMatched = await user.comparePassword(password);
    if (!isMatched)
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    res.status(200).json({
      message: "User Login",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const logoutUser = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({
      email,
    });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json({
      message: "Logout Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
    console.log("Error:", error);
  }
};

export { registerUser, loginUser, logoutUser };
