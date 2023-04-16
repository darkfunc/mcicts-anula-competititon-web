let yearElms = document.querySelectorAll('.year')

yearElms.forEach(el=>{
    el.innerHTML = new Date().getFullYear()
})

const hamburgerButton = document.querySelector('.hamburger-btn')
const menu = document.querySelector('.mobile-menu')


hamburgerButton.addEventListener('click', ()=>{
    hamburgerButton.classList.toggle('close')
    menu.classList.toggle('hidden')
    menu.classList.toggle('flex')
})
