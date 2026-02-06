const User = require("../models/user.model");
const bcrypt = require("bcrypt");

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
    res.status(500).json({ message: "Server error" });
  }
}

// Login system 

async function login(req, res){
  try{
    const {email, password}= req.body ;

    const user = await User.findOne({email})
    if(!user){
      return res.status(400).json({message: "User not found!"})
    }
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    // user.updateOne({is_logged_in})

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}


module.exports = { signUp, login };
