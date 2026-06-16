const deleteIcon = document.querySelector(".delete"),
      categoryFilter = document.querySelector("#category-filter")

if(deleteIcon){

    deleteIcon.addEventListener("click", (e) =>{
    
        e.preventDefault()
    
        const endPoint = `/blogs/${deleteIcon.dataset.id}`
    
        fetch(endPoint, {
            
            method: "DELETE"
    
        })
    
            .then(response => response.json())
            .then(data => {
                
                if(data.redirect) window.location.href = data.redirect
    
            })
    
    })

}

if(categoryFilter){

    categoryFilter.addEventListener("change", (e) =>{

        const selectedCategory = e.target.value,
              blogItems = document.querySelectorAll(".single")

        blogItems.forEach(blog =>{
        
            if(selectedCategory === '' || blog.getAttribute("data-category") === selectedCategory){

                blog.style.display = "block"

            }else{

                blog.style.display = "none"


            }
        
        })

    })

} 