let arr = [
    {
        "dp": "https://plus.unsplash.com/premium_photo-1664359678863-a53f20264221?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "story": "https://plus.unsplash.com/premium_photo-1664359679143-fdd30ea5fa20?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        "dp": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "story": "https://images.unsplash.com/photo-1628125660717-5190c3fdfb86?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        "dp": "https://images.unsplash.com/photo-1664575600850-c4b712e6e2bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "story": "https://images.unsplash.com/photo-1664574654529-b60630f33fdb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        "dp": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "story": "https://images.unsplash.com/photo-1612536295020-34428662e57d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
        "dp": "https://images.unsplash.com/photo-1539825263218-558f47e96dd7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "story": "https://plus.unsplash.com/premium_photo-1694425773163-d8d730608767?q=80&w=704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },

];
    let screen = document.querySelector(".full");
    let storyia = document.querySelector(".storyia");
    let jog ="";
    arr.forEach(function(val,idx){
            jog += `<div class="stories">
                    <img id="${idx}" src="${val.dp}">
                </div>`

    })
        storyia.innerHTML = jog

        storyia.addEventListener("click",function(dets){
            screen.style.display = "block"
            screen.style.backgroundImage = `url(${arr[dets.target.id].story})`

            setTimeout(function(){
            screen.style.display = "none"

            },2500)
            
        })

