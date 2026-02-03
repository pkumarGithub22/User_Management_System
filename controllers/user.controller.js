let User = require("../models/user.model");

async function signUp(req, res){
    const {name,email,password,role} = req.body;
    const userExists = await User.findOne({email});
    if(userExists){
        return res.status(400).json({message:"User already exist!"})
    }

    const user = await User.create({name,email,password,role});
    res.status(201).json({message:"User register successfully!",user});

    
}


module.exports = {
    signUp
}