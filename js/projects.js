/* ==========================================================================
   projects.js: the light and the tilt that follow the mouse on project cards
   The look itself is in projects.css. Touch screens don't use this file.
   ========================================================================== */

const MAX_TILT = 12;

const hasMouse = matchMedia("(hover: hover)").matches;
const wantsLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function followMouse(card, event) {
  const box = card.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;

  card.style.setProperty("--x", `${x}px`);
  card.style.setProperty("--y", `${y}px`);

  // From -0.5 at the left or top edge to 0.5 at the right or bottom edge.
  card.style.setProperty("--tilt-y", `${(x / box.width - 0.5) * MAX_TILT}deg`);
  card.style.setProperty("--tilt-x", `${(0.5 - y / box.height) * MAX_TILT}deg`);
}

function resetCard(card) {
  ["--x", "--y", "--tilt-x", "--tilt-y"].forEach((name) => card.style.removeProperty(name));
}

if (hasMouse && !wantsLessMotion) {
  document.querySelectorAll(".project").forEach((card) => {
    card.addEventListener("pointermove", (event) => followMouse(card, event));
    card.addEventListener("pointerleave", () => resetCard(card));
  });
}
