const deleteIcon = document.querySelector(".delete")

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