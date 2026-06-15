import mongoose from "mongoose"

const blogSchema = new mongoose.Schema({
    
    title:{

        type: String,
        required: [true, "Title is required"],
        trim: true,
        minlength: [3, "Title must be at least 3 characters long"]

    },

    snippet:{
        
        type: String,
        required: [true, "Snippet is required"],
        trim: true

    },

    body:{
        
        type: String,
        required: [true, "Body is required"]

    },

    author:{

        type: String,
        default: "Anonymous"

    },

    category:{
        
        type: String,
        enum: ["Technology", "Science", "Faith", "Business", "Entertainment", "Other"],
        default: "Other",

    }

}, { timestamps: true })

const Blog = mongoose.model("Blog", blogSchema)

export default Blog