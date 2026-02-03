const express = require('express');
const app = express();
require('dotenv').config();
const port = process.env.PORT||5000;
const dbconnect = require("./db/dbConnection")
dbconnect();

app.use(express.json())

const userRouter  = require("./routes/user.route");

app.use("/api/user", userRouter)

app.get("/", (req,res)=>{
    res.end("execution dine ")
})

app.listen(port,(req,res)=>{
    console.log("Server is running at port",port)
})

