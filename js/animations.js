/* ==========================================================================
   animations.js: text animations and scroll reveal
   ========================================================================== */

const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1. Titles that arrive letter by letter
   Each letter gets its own span. Screen readers still get the whole title. */

function splitLetters(element) {
  const textNode = [...element.childNodes].find(
    (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
  );
  const text = textNode.textContent.trim();
  let index = 0;

  const title = document.createElement("span");
  title.setAttribute("aria-hidden", "true");

  text.split(" ").forEach((word, wordNumber) => {
    if (wordNumber > 0) title.append(" ");

    const wordElement = document.createElement("span");
    wordElement.className = "word";

    [...word].forEach((character) => {
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = character;
      letter.style.setProperty("--index", index++);
      wordElement.append(letter);
    });

    title.append(wordElement);
  });

  const readable = document.createElement("span");
  readable.className = "visually-hidden";
  readable.textContent = text;

  textNode.replaceWith(readable, title);
  element.classList.add("has-letters");
}

if (!prefersReducedMotion) {
  document.querySelectorAll(".hero-name, .numbered-heading, .contact-title").forEach(splitLetters);
}

/* 2. About text that lights up word by word while scrolling */

function splitWords(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((node) => {
    // Keep the spaces, and put every word in its own span.
    const parts = node.textContent.split(/(\s+)/).map((part) => {
      if (!part.trim()) return part;
      const word = document.createElement("span");
      word.className = "scroll-word";
      word.textContent = part;
      return word;
    });
    node.replaceWith(...parts);
  });
}

function startScrollWords() {
  document.querySelectorAll(".about-text > p").forEach(splitWords);
  const words = [...document.querySelectorAll(".scroll-word")];

  const lightWords = () => {
    // A word lights up when it rises above this line on the screen.
    const line = window.innerHeight * 0.72;

    // Read all positions first, then change the classes. This keeps scrolling smooth.
    const isLit = words.map((word) => {
      const box = word.getBoundingClientRect();
      const shift = (box.left / window.innerWidth) * box.height;
      return box.top + shift < line;
    });
    words.forEach((word, index) => word.classList.toggle("is-lit", isLit[index]));
  };

  let isWaiting = false;
  window.addEventListener("scroll", () => {
    if (isWaiting) return;
    isWaiting = true;
    requestAnimationFrame(() => {
      lightWords();
      isWaiting = false;
    });
  }, { passive: true });

  lightWords();
}

if (!prefersReducedMotion) {
  startScrollWords();
}

/* 3. Scroll reveal
   Every element with the "reveal" class fades in once, when it is reached. */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  // Start a little before the element reaches the screen, so nothing appears late.
  { rootMargin: "0px 0px 80px 0px" }
);

document.querySelectorAll(".reveal, .has-letters").forEach((element) => {
  revealObserver.observe(element);
});

/* 4. Typed tagline
   Types each ending in turn and stops on the last one. */

const TAGLINE_START = "I build ";
const TAGLINE_ENDINGS = ["websites.", "dashboards.", "mobile apps."];

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function typeTagline() {
  const tagline = document.querySelector("#tagline");
  tagline.classList.add("is-typing");
  tagline.textContent = TAGLINE_START;

  for (const ending of TAGLINE_ENDINGS) {
    for (let length = 1; length <= ending.length; length++) {
      tagline.textContent = TAGLINE_START + ending.slice(0, length);
      await wait(75);
    }

    const isLast = ending === TAGLINE_ENDINGS.at(-1);
    if (isLast) break;

    await wait(1100);

    for (let length = ending.length; length >= 0; length--) {
      tagline.textContent = TAGLINE_START + ending.slice(0, length);
      await wait(35);
    }
  }

  await wait(1200);
  tagline.classList.remove("is-typing");
}

if (!prefersReducedMotion) {
  typeTagline();
}
