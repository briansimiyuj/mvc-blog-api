import express from "express"
import { createBlog, createBlogPost, deleteBlog, getAllBlogs, getSingleBlog, updateBlog } from "../controllers/blogController.js"

const router = express.Router()

router.get("/", getAllBlogs)

router.post("/create", createBlog)

router.get("/create", createBlogPost)

router.get("/:id", getSingleBlog)

router.delete("/:id", deleteBlog)

router.put("/:id", updateBlog)

export default router

