let typeIndex = 1;
let typeArray = ["society", "healthcare", "finance", "agriculture", "education", "government"];
document.addEventListener("DOMContentLoaded", () => {
  let homeWords = document.querySelector(".typing-anime");
  setTimeout(() => {
    if (homeWords) {
      setInterval(() => {
        homeWords.innerHTML = typeArray[typeIndex];
        typeIndex++;
        if (typeIndex === typeArray.length) typeIndex = 0;
      }, 3500);
    }
    let vid = document.querySelector("#backvideo");
    if (vid) {
      vid.play();
    }
    if (document.querySelector(".preloader-container"))
      document.querySelector(".preloader-container").classList.add("hidden");
    if (document.getElementById("container")) document.getElementById("container").classList.remove("hidden");
  }, 1000);
});

const hamburgerButton = document.querySelector(".hamburger-btn");
const menu = document.querySelector(".mobile-menu");

hamburgerButton.addEventListener("click", () => {
  hamburgerButton.classList.toggle("close");
  menu.classList.toggle("hidden");
  menu.classList.toggle("flex");
});

let yearElms = document.querySelectorAll(".year");

yearElms.forEach((el) => {
  el.innerText = new Date().getFullYear();
});
