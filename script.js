import express from "express"
import dotenv from "dotenv"
import fs from "fs"
import { dirname, join } from "path"
import connectDB from "./config/db.js"
import { fileURLToPath } from "url"
import router from "./routes/blogRoutes.js"
import Blog from "./models/Blog.js"
import logger from "./middleware/logger.js"

dotenv.config()

connectDB()

const app = express(),
      PORT = process.env.PORT || 3000,
      __fileName = fileURLToPath(import.meta.url), 
      __dirName = dirname(__fileName)

app.use(express.json())
      
app.use(express.urlencoded({ extended: true }))

app.set("view engine", "ejs")

app.use(express.static(join(__dirName, "public")))

app.get("/", async(req, res) =>{

    const blogs = await Blog.find()
                           .sort({ createdAt: -1 })
    
    res.render("index", { title: "Home", blogs })

})

app.get("/about", (req, res) =>{

    res.render("about", { title: "About" })

})

app.use("/blogs", router)


      
app.listen(PORT, () =>{

    console.log(`Server is running on port ${PORT}`)

})

app.get("/test-error", (req, res, next) => {
    
    const err = new Error("Test error triggered manually")
    
    err.status = 500 
    
    next(err)
    
})

app.use((req, res) =>{
    
    res.status(404).render("404", { title: 'Not Found Page' })

})

app.use((err, req, res, next) =>{
    
    console.error(err.stack)

    logger.emit("log", `Error: ${err.message}`)

    logger.emit("grade", "PART 7 ✅ Global error handler and 404 middleware added")

    res.status(err.status || 500).json({ error: err.message || "Internal Server Error" })

})