let typeIndex = 1;
let typeArray = [
  "society",
  "healthcare",
  "finance",
  "agriculture",
  "education",
  "government",
];
let links = [
  "https://en.wikipedia.org/wiki/Society",
  "https://en.wikipedia.org/wiki/Healthcare",
  "https://en.wikipedia.org/wiki/Finance",
  "https://en.wikipedia.org/wiki/Agriculture",
  "https://en.wikipedia.org/wiki/Education",
  "https://en.wikipedia.org/wiki/Government",
];

document.addEventListener("DOMContentLoaded", () => {
  let homeWords = document.querySelector(".typing-anime");
  let learnMore = document?.getElementById("learn-more");
  setTimeout(() => {
    if (homeWords) {
      setInterval(() => {
        homeWords.innerHTML = typeArray[typeIndex];
        learnMore.href = links[typeIndex];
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
    if (document.getElementById("container"))
      document.getElementById("container").classList.remove("hidden");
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
