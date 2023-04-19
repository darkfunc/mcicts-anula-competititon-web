class TypingAnime {
  constructor(arr, element, delay) {
    this.arr = arr;
    this.element = element;
    this.delay = delay;
  }
  async type() {
    let i = 0;
    while (i < this.arr.length) {
      await new Promise((resolve) => setTimeout(resolve, this.delay));
      this.element.innerText = this.arr[i];
      i++;
      if (i == this.arr.length) {
        i = 0;
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const dotTypeAnime  = new TypingAnime(['.','..','...'], document.getElementById('preloader-dots'), 300)
  dotTypeAnime.type()
  setTimeout(()=>{
    document.querySelector(".preloader-container").classList.add("hidden");
    document.getElementById("container").classList.remove("hidden");
  },1200)
});

const hamburgerButton = document.querySelector(".hamburger-btn");
const menu = document.querySelector(".mobile-menu");

hamburgerButton.addEventListener("click", () => {
  hamburgerButton.classList.toggle("close");
  menu.classList.toggle("hidden");
  menu.classList.toggle("flex");
});



const typingAnime = new TypingAnime(
  [
    "society",
    "healthcare",
    "finance",
    "agriculture",
    "education",
    "government",
  ],
  document.querySelector(".typing-anime"),
  3500
);
typingAnime.type();

let yearElms = document.querySelector(".year");

yearElms.innerText = new Date().getFullYear();
