const hamburgerButton = document.querySelector('.hamburger-btn')
const menu = document.querySelector('.mobile-menu')

hamburgerButton.addEventListener('click', ()=>{
    hamburgerButton.classList.toggle('close')
    menu.classList.toggle('hidden')
    menu.classList.toggle('flex')
})

class TypingAnime{
    constructor(arr, element, delay){
        this.arr = arr
        this.element = element
        this.delay = delay
    }
    async type(){
  
        let i=0
        while(i<5){
            await new Promise(resolve=> setTimeout(resolve, this.delay))
            this.element.innerText = this.arr[i]
            i++
            if(i==4){
                i=0
            }
        } 
    }
}

const typingAnime = new TypingAnime(['society','healthcare','education', 'finance', "government", 'agriculture'], document.querySelector('.typing-anime'), 2500)
typingAnime.type()

let yearElms = document.querySelectorAll('.year')

yearElms.forEach(el=>{
    el.innerHTML = new Date().getFullYear()
})

let $ = document.querySelectorAll('.mcicts')
$.forEach($$=>{
    if($$.innerHTML!=="MCICTS"){
        location.href="/pages/404.html"
    }
})

