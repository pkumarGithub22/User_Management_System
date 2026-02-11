const User = require("../models/user.model");
const bcrypt = require("bcrypt");


//  SIGNUP 1
async function signUp(req, res) {
  try {
    const { name, email, password, role} = req.body;
    console.log(name,email)
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists!" });
    }


    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
      
    });
    res.status(201).json({
      message: "User registered successfully!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("SERVER ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
}

// Login system 

async function login(req, res) {
  try {
    const { email, password } = req.body;   

    console.log("LOGIN BODY 👉", email, password);

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found!" });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // ✅ FIXED LINE
    user.is_logged_in = true;
    await user.save();

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name || "",   // 👈 undefined se bachav
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
}

// logout
async function logout(req, res) {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId); // ✅ Model se find

    if (!user) {
      return res.status(400).json({ message: "User invalid" });
    }

    user.is_logged_in = false;
    await user.save();

    res.status(200).json({
      message: "User logout successful",
    });

  } catch (error) {
    console.error("Logout ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
}

// Update profile
async function updateProfile(req, res) {
  try {
    const { userId, name, email } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // update only allowed fields
    if (name) user.name = name;
    if (email) user.email = email;

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name || "",
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("UPDATE ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
}

async function getAllUser(req, res) {
  try{
    const users = await User.find().select("-password");
    res.status(200).json({
      message:"User feteched Succesfully ",
      totalUser: users.length,
      data : users,

    });
  }
  catch(error){
    console.error("Get all users error", error)
    res.status(500).json({
      message:"Server error"
    });
  }
}
async function getSingleUser(req, res) {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "userId is required",
      });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Get single user error", error);
    res.status(500).json({
      message: "Server error",
    });
  }
}


module.exports = { signUp, login , logout, updateProfile, getAllUser,getSingleUser };