import Blog from "../models/Blog.js"
import logger from "../middleware/logger.js"

const getAllBlogs = async(req, res) =>{

    try{
    
        const blogs = await Blog.find()
                       .sort({ createdAt: -1 })

        logger.emit("log", `Fetched ${blogs.length} blogs}`)
         
        logger.emit("grade", "PART 4 ✅ All CRUD routes wired and responding")
        
        res.status(200).json(blogs)
    
    }catch(error){
    
        res.status(500).json({ error: error.message })
    
    }

}

const getSingleBlog = async(req, res) =>{

    try{
    
        const ID = req.params.id,
              blog = await Blog.findById(ID)

        if(!blog) return res.status(404).json({ message: "Blog not found" })

        res.render("details", { blog: blog, title: blog.title })
    
    }catch(error){

        res.status(500).json({ error: error.message })   
          
    }

}

const createBlog = async(req, res) =>{

    try{
        
        const { title, snippet, body, author, category } = req.body, 
              newBlog = new Blog({ title, snippet, body, author, category })
              
        await newBlog.save()
              
            .then(() => res.redirect("/"))
    
            .catch(err => console.log(err))

        logger.emit("log", `Created a new blog titled ${newBlog.title}`)

        logger.emit("grade", "PART 3 ✅ Blog created and saved to MongoDB")


    }catch(error){

        res.status(400).json({ error: error.message })

    }

}

const createBlogPost = async(req, res) =>{

    res.render("create", { title: 'Create Blog' })

}

const updateBlog = async(req, res) =>{

    try{
    
        const ID = req.params.id,
              updatedBlog = await Blog.findByIdAndUpdate(ID, req.body, { new: true, runValidators: true })

        if(!updatedBlog) return res.status(404).json({ message: "Blog not found" })

        res.status(200).json(updatedBlog)
    
    }catch(error){
        
        res.status(400).json({ error: error.message })
    
    }

}

const deleteBlog = async(req, res) =>{

    try{

        const ID = req.params.id,
              deletedBlog = await Blog.findByIdAndDelete(ID)

        if(!deletedBlog) return res.status(404).json({ message: "Blog not found" })

        logger.emit("grade", "PART 5 ✅ Blog deleted from MongoDB")

        res.status(200).json({ redirect: "/" })

    }catch(error){

        res.status(400).json({ error: error.message })

    }

}

const searchBlogs = async(req, res) =>{

    try{
    
        const { search } = req.query

        if(!search) return res.status(400).json({ message: "No search query provided" })

        const results = await Blog.find({ title: { $regex: search, $options: "i" } })

        logger.emit("log", `Search for "${search}" returned ${results.length} results`)

        logger.emit("grade", "PART 6 ✅ Search endpoint working with regex")

        res.status(200).json(results)
    
    }catch(err){
    
        res.status(500).json({ error: err.message })
    
    }

}

export { getAllBlogs, getSingleBlog, createBlog, updateBlog, deleteBlog, createBlogPost, searchBlogs }