/* ==========================================================================
   resume.js: full-screen resume viewer
   Without JavaScript the button is a normal link to the PDF.
   ========================================================================== */

const resumeDialog = document.querySelector("#resume-dialog");
const resumePage = document.querySelector("#resume-page");
const resumeImage = resumePage.querySelector("img");
const zoomButton = document.querySelector("#resume-zoom");

const skipSlide = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Get the resume picture after the rest of the page, so the viewer opens at once.
window.addEventListener("load", () => {
  resumeImage.loading = "eager";
});

/* Open and close --------------------------------------------------------- */

const SLIDE = [
  { transform: "translateY(100%)" },
  { transform: "translateY(0)" },
];

function slide(direction) {
  return resumeDialog.animate(SLIDE, {
    duration: skipSlide ? 0 : 380,
    easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    direction,
  }).finished;
}

function openResume() {
  setZoom(false);
  resumeDialog.showModal();
  resumePage.scrollTo(0, 0);
  slide("normal");
}

async function closeResume() {
  await slide("reverse");
  resumeDialog.close();
}

document.querySelector("#open-resume").addEventListener("click", (event) => {
  event.preventDefault();
  openResume();
});

document.querySelector("#resume-close").addEventListener("click", closeResume);

// The Escape key slides the viewer away too.
resumeDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeResume();
});

// Close when the visitor clicks beside the page.
resumePage.addEventListener("click", (event) => {
  if (event.target === resumePage) closeResume();
});

/* Zoom ------------------------------------------------------------------- */

function setZoom(isZoomed) {
  resumePage.classList.toggle("is-zoomed", isZoomed);
  zoomButton.setAttribute("aria-pressed", isZoomed);
  zoomButton.textContent = isZoomed ? "Zoom out" : "Zoom in";
}

function toggleZoom() {
  setZoom(!resumePage.classList.contains("is-zoomed"));
}

zoomButton.addEventListener("click", toggleZoom);

// Clicking the page zooms in on the place that was clicked.
resumeImage.addEventListener("click", (event) => {
  const before = resumeImage.getBoundingClientRect();
  const x = (event.clientX - before.left) / before.width;
  const y = (event.clientY - before.top) / before.height;

  toggleZoom();

  const after = resumeImage.getBoundingClientRect();
  resumePage.scrollBy(
    after.left + after.width * x - event.clientX,
    after.top + after.height * y - event.clientY
  );
});
