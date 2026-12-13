document.documentElement.classList.add("js");

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-header nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("open");
    });
  });
}

const currentPage = document.body.dataset.page;
document.querySelectorAll(".site-header nav a").forEach((link) => {
  const href = link.getAttribute("href");
  const isCurrent = currentPage === "home"
    ? href === "index.html"
    : href === `${currentPage}.html`;
  if (isCurrent) {
    link.classList.add("active");
  }
});

const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

const heroArt = document.querySelector(".hero-art");
if (heroArt && window.matchMedia("(pointer: fine)").matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroArt.style.setProperty("--tilt-x", `${x * 10}px`);
    heroArt.style.setProperty("--tilt-y", `${y * 10}px`);
  });

  heroArt.addEventListener("pointerleave", () => {
    heroArt.style.setProperty("--tilt-x", "0px");
    heroArt.style.setProperty("--tilt-y", "0px");
  });
}
