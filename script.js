import express from "express"
import dotenv from "dotenv"
import fs from "fs"
import { dirname, join } from "path"
import connectDB from "./config/db.js"
import { fileURLToPath } from "url"

dotenv.config()

connectDB()

const app = express(),
      PORT = process.env.PORT || 3000,
      __fileName = fileURLToPath(import.meta.url), 
      __dirName = dirname(__fileName)

app.use(express.static(join(__dirName, "public")))
      
app.listen(PORT, () =>{

    console.log(`Server is running on port ${PORT}`)

})