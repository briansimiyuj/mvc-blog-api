import { describe, expect, test } from "vitest"
import { getAllBlogs } from "../controllers/blogController"

describe("CRUD operations for blogs", () =>{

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

})