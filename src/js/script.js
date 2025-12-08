// Flag to prevent scroll bounce on page load
let isInitialLoad = true;

// Scroll to hero section smoothly on page load
document.addEventListener("DOMContentLoaded", function () {
  if (isInitialLoad) {
    isInitialLoad = false;
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }

  // Initialize AOS if available
  if (typeof AOS !== "undefined" && AOS && typeof AOS.init === "function") {
    AOS.init({
      offset: 100,
      duration: 600,
      easing: "ease-in-out",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }
});

//  GSAP ANIMASI
// Fade Up Smooth
function gsapFadeUp(selector) {
  gsap.fromTo(
    selector,
    { opacity: 0, y: 100 },
    { opacity: 1, y: 0, duration: 3, ease: "power4.out" }
  );
}

function gsapFadeIn(selector) {
  gsap.fromTo(
    selector,
    { opacity: 0 },
    { opacity: 1, duration: 5, ease: "power4.out" }
  );
}

// Fade Right Smooth
function gsapFadeRight(selector) {
  gsap.fromTo(
    selector,
    { opacity: 0, x: -150 },
    { opacity: 1, x: 0, duration: 3, ease: "power4.out" }
  );
}

// Fade Left Smooth
function gsapFadeLeft(selector) {
  gsap.fromTo(
    selector,
    { opacity: 0, x: 150 },
    { opacity: 1, x: 0, duration: 3, ease: "power4.out" }
  );
}

// Animasi per section (desktop only)
const sectionAnimations = {
  home: () => {
    gsapFadeIn("#home");
  },

  about: () => {
    gsapFadeIn("#about"); 
  },

  portfolio: () => {
    gsapFadeRight("#portfolio");
  },

  clients: () => {
    gsapFadeUp("#clients");
  },

  blog: () => {
    gsapFadeRight("#blog");
  },

  contact: () => {
    gsapFadeLeft("#contact");
  },
};

//  SHOW SECTION (desktop only)
const sections = ["home", "about", "portfolio", "clients", "blog", "contact"];

function showSection(id) {
  sections.forEach((sec) => {
    const el = document.getElementById(sec);
    if (!el) return;

    if (window.innerWidth >= 1024) {
      if (sec === id) {
        el.classList.remove("lg:hidden");
        el.classList.add("lg:block");

        // Jalankan animasi
        setTimeout(() => {
          if (sectionAnimations[id]) sectionAnimations[id]();
        }, 50);
      } else {
        el.classList.add("lg:hidden");
      }
    }
  });
}

//  NAVBAR FIXED
window.onscroll = function () {
  const header = document.querySelector("header");
  const fixedNav = header.offsetTop;

  if (window.pageYOffset > fixedNav) {
    header.classList.add("navbar-fixed");
  } else {
    header.classList.remove("navbar-fixed");
  }
};

//  HAMBURGER MENU
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("hamburger-active");
    if (navMenu) navMenu.classList.toggle("hidden");
  });
}
