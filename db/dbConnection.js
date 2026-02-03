const mongoose = require('mongoose');
require('dotenv').config();

// async function dbconnect(){
//     await mongoose.connect(process.env.DB_URI)
//         .then(()=>{
//             console.log("DB connected successfully!")
//         })
//         .catch(()=>{
//             console.log("getting error to connect db")
//         })

// }

async function dbconnect(){
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("getting error to connect db")
        
    }
   
       

}
module.exports = dbconnect;