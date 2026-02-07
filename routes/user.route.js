const express = require("express")
const router = express.Router();
const {signUp,login, logout, updateProfile}= require("../controllers/user.controller");

router.post("/signup", signUp);

router.post("/login", login);

router.post("/logout", logout);

router.post("/updateProfile", updateProfile);

module.exports = router;