import { beforeAll, describe, expect, test } from "vitest"
import { createBlog, deleteBlog, getAllBlogs, getSingleBlog } from "../controllers/blogController"
import Blog from "../models/Blog"

describe("CRUD operations for blogs", () =>{

    let testBlogID

    beforeAll(async () =>{
    
        const blog = new Blog({

            title: "Test blog",
            snippet: "This is a test blog",
            body: "This is a test blog",
            author: "Test author"
            
        })

        const savedBlog = await blog.save()

        testBlogID = savedBlog._id
    
    })

    test("fetch all blogs", async() =>{
    
        const req = {},
              res ={

                status: function(code){

                    this.code = code
                    return this
                     
                },
                
                json: function(data){

                    this.data = data
                    return this

                }
                  
              }

        await getAllBlogs(req, res)

        expect(res.code).toBe(200)

        expect(res.data).toBeInstanceOf(Array)
    
    }, 30000)

    test("fetch a single blog", async() =>{

        const req = { params: { id: testBlogID } },
              res ={

                status: function(code){

                    this.code = code
                    return this

                },

                json: function(data){

                    this.data = data
                    return this

                },

                render: function(view, data){

                    this.view = view
                    this.data = data
                    return this
                    
                }

              }

        await getSingleBlog(req, res)

        expect(res.view).toBe("details")

        expect(res.data.blog._id.toString()).toBe(testBlogID.toString())

        expect(res.data.title).toBe("Test blog")
    
    })

    test("delete a blog", async() =>{

        const req = { params: { id: testBlogID } },
              res ={

                status: function(code){

                    this.code = code
                    return this

                },

                json: function(data){

                    this.data = data
                    return this

                },

                render: function(view, data){

                    this.view = view
                    this.data = data
                    return this

                }
              }

        await deleteBlog(req, res)

        expect(res.code).toBe(200)

        expect(res.data).toEqual({ redirect: "/" })
        
    })

    test("create a blog", async() =>{
    
        const req ={

            body:{
                
                title: "What Is Node JS",
                snippet: "Node JS is a runtime environment for executing JavaScript code outside of a browser",
                body: "Node JS is a runtime environment for executing JavaScript code outside of a browser. It is used to build server-side applications and can be used to create APIs, web servers, and other types of applications. Node JS is built on the V8 JavaScript engine and uses an event-driven, non-blocking I/O model, which makes it highly efficient for handling large amounts of data and connections.",
                author: "Brian Simiyu"
                
            }

        },
        res ={

            status: function(code){

                this.code = code
                return this

            },

            json: function(data){

                this.data = data
                return this

            },

            render: function(view, data){

                this.view = view
                this.data = data
                return this

            },

            redirect: function(url){
                
                this.redirectUrl = url
                return this

            }
        }

        await createBlog(req, res)

        expect(res.redirectUrl).toBe("/")
    
    })

})