function togglemode() {
    const html= document.documentElement
    html.classList.toggle("light")

    const img = document.querySelector("#perfil img")
    if (html.classList.contains ("light")) {
        img.setAttribute ("src", "assets/Design_sem_nome__3_-removebg-preview.png")
    } else {
            img.setAttribute ("src", "assets/assets/Design_sem_nome__2_-removebg-preview.png")
        }
    
}