import express from "express"
import dotenv from "dotenv"
import fs from "fs"
import connectDB from "./config/db.js"

dotenv.config()

connectDB()

const app = express(),
      PORT = process.env.PORT || 3000
      
app.listen(PORT, () =>{

    console.log(`Server is running on port ${PORT}`)

})