var arr = [
    {dp:"https://images.unsplash.com/photo-1604514628550-37477afdf4e3?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9kZWxzfGVufDB8fDB8fHww",story:"https://images.unsplash.com/photo-1604514775346-3f40ef356d68?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D"
            },{dp:"https://images.unsplash.com/photo-1611601322175-ef8ec8c85f01?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ,story :"https://images.unsplash.com/photo-1612989472578-54dc66d757ec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8"}
            ,{dp:"https://images.unsplash.com/photo-1622396636133-ba43f812bc35?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ,story :"https://images.unsplash.com/photo-1622395853260-d69c3bbca3a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8"}
            ,{dp:"https://images.unsplash.com/photo-1625043811738-6da23ad2b469?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4fHx8ZW58MHx8fHx8" ,story :"https://images.unsplash.com/photo-1640343631277-50e2c221eedb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D"}
]
var stories = document.querySelector("#stories")
var clutter = ""

arr.forEach(function(elem,idx){
    clutter += `<div class="story">
            <img id= "${idx}"src="${elem.dp} alt="">
        </div>`
    
})

stories.innerHTML = clutter

stories.addEventListener("click", function(details){
   document.querySelector("#full-screen").style.display = "block"
   document.querySelector("#full-screen").style.backgroundImage = `url(${arr[details.target.id].story})`
    
   setTimeout(function(){
     document.querySelector("#full-screen").style.display = "none"
   },3000)
})