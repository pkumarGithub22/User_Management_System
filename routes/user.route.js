const express = require("express")
const router = express.Router();
const {signUp,login, logout, updateProfile, getAllUser}= require("../controllers/user.controller");

router.post("/signup", signUp);

router.post("/login", login);

router.post("/logout", logout);

router.post("/updateProfile", updateProfile);

router.post("/getAllUser", getAllUser);

module.exports = router;