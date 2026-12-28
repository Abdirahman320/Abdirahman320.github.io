/* ==========================================================================
   navigation.js: mobile menu, active link, hiding header, progress bar
   ========================================================================== */

const header = document.querySelector(".site-header");
const menu = document.querySelector("#menu");
const menuButton = document.querySelector("#menu-button");
const progressBar = document.querySelector(".progress-bar");
const navLinks = document.querySelectorAll(".nav-links a");

/* Mobile menu ------------------------------------------------------------ */

function setMenuOpen(isOpen) {
  menu.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!menu.classList.contains("is-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

/* Header and progress bar ------------------------------------------------ */

let lastScroll = window.scrollY;

function updateHeader() {
  const scroll = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const menuIsOpen = menu.classList.contains("is-open");

  progressBar.style.transform = `scaleX(${pageHeight > 0 ? scroll / pageHeight : 0})`;
  header.classList.toggle("is-scrolled", scroll > 20);

  // Ignore very small movements so the header doesn't flicker.
  if (Math.abs(scroll - lastScroll) > 6) {
    const scrollingDown = scroll > lastScroll;
    header.classList.toggle("is-hidden", scrollingDown && scroll > 200 && !menuIsOpen);
    lastScroll = scroll;
  }
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* Highlight the link of the section on screen ---------------------------- */

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      link.classList.toggle("is-active", entry.isIntersecting);
    });
  },
  // Watch only a thin band in the middle of the screen.
  { rootMargin: "-50% 0px -49% 0px" }
);

document.querySelectorAll("section[id]").forEach((section) => {
  sectionObserver.observe(section);
});
