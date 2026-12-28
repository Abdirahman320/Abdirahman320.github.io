/* ==========================================================================
   experience.js: company tabs in the Experience section
   ========================================================================== */

const jobTabs = document.querySelector(".job-tabs");
const tabs = [...jobTabs.querySelectorAll("button")];

// Moves the coloured line beside the selected tab (under it on a phone).
function moveLine() {
  const selected = jobTabs.querySelector('[aria-selected="true"]');
  const isRow = matchMedia("(max-width: 760px)").matches;

  jobTabs.style.setProperty("--line-start", `${isRow ? selected.offsetLeft : selected.offsetTop}px`);
  jobTabs.style.setProperty("--line-size", `${isRow ? selected.offsetWidth : selected.offsetHeight}px`);
}

function openJob(selectedTab) {
  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    const job = document.getElementById(tab.getAttribute("aria-controls"));

    tab.setAttribute("aria-selected", isSelected);
    tab.tabIndex = isSelected ? 0 : -1;
    job.classList.toggle("is-open", isSelected);
  });

  // On a phone, bring a half-hidden tab fully into view.
  jobTabs.scrollTo({ left: selectedTab.offsetLeft - 20, behavior: "smooth" });
  moveLine();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openJob(tab));

  // Arrow keys move between the companies.
  tab.addEventListener("keydown", (event) => {
    const steps = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const step = steps[event.key];
    if (!step) return;

    event.preventDefault();
    const nextTab = tabs[(index + step + tabs.length) % tabs.length];
    openJob(nextTab);
    nextTab.focus();
  });
});

openJob(tabs[0]);
window.addEventListener("resize", moveLine);
document.fonts.ready.then(moveLine);
