const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});


const progressBars = document.querySelectorAll(".progress");

function animateBars() {
  progressBars.forEach(bar => {
    const value = bar.getAttribute("data-value");
    const innerBar = bar.querySelector("i");
    innerBar.style.width = value + "%";
  });
}

window.addEventListener("DOMContentLoaded", animateBars);

document.getElementById("year").textContent = new Date().getFullYear();
