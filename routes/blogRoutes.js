import express from "express"
import { createBlog, createBlogPost, deleteBlog, getAllBlogs, getSingleBlog, searchBlogs, updateBlog } from "../controllers/blogController.js"

const router = express.Router()

router.get("/", getAllBlogs)

router.post("/", createBlog)

router.get("/create", createBlogPost)

router.get("/search", searchBlogs)

router.get("/:id", getSingleBlog)

router.delete("/:id", deleteBlog)

router.put("/:id", updateBlog)

export default router

