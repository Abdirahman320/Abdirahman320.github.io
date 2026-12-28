/* ==========================================================================
   theme.js: dark and light mode
   Loaded in <head> so the right colours are set before the page is drawn.
   ========================================================================== */

// Mode for a first visit. Change it to "light" if you prefer.
const DEFAULT_THEME = "dark";

const root = document.documentElement;

root.classList.add("js");
root.dataset.theme = readSavedTheme() || DEFAULT_THEME;

// Some browsers block storage in private mode, so both functions use try/catch.
function readSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The theme still changes. It just won't be remembered.
  }
}

function toggleTheme(button) {
  const newTheme = root.dataset.theme === "dark" ? "light" : "dark";

  const applyTheme = () => {
    root.dataset.theme = newTheme;
    saveTheme(newTheme);
  };

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!document.startViewTransition || reducedMotion) {
    applyTheme();
    return;
  }

  // Open the new theme as a circle that grows from the button.
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.startViewTransition(applyTheme).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 500, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
    );
  }).catch(() => {
    // The animation was skipped. The theme has still changed.
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("#theme-button");
  button.addEventListener("click", () => toggleTheme(button));
});
