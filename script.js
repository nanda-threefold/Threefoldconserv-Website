function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
}


let lastScrollTop = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        // Scroll Down
        header.style.top = "-100px";
    } else {
        // Scroll Up
        header.style.top = "0";
    }

    lastScrollTop = scrollTop;
});

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "none";
    }
});

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

    index++;
    if (index >= slides.length) {
        index = 0;
    }
}

setInterval(showSlide, 4000); // change every 4 seconds


// Show button when user scrolls down 200px
window.onscroll = function() {
  let btn = document.getElementById("scrollBtn");
  btn.style.display =
    document.documentElement.scrollTop > 200 ? "block" : "none";
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
  const menu = document.getElementById("navMenu");
  if (menu.style.display === "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}

