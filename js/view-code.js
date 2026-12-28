/* ==========================================================================
   view-code.js: a "View code" button beside every section heading
   It shows the HTML of that section, exactly as it is in index.html.
   This file runs first, before other scripts change the page.
   ========================================================================== */

const codeDialog = document.querySelector("#code-dialog");
const codeTitle = document.querySelector("#code-title");
const codeContent = document.querySelector("#code-content");

function showCode(title, html) {
  codeTitle.textContent = `HTML of ${title}`;
  codeContent.replaceChildren();

  // Split the code into tags and text, so the tags can have their own colour.
  html.split(/(<[^>]+>)/).forEach((part) => {
    if (part.startsWith("<")) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = part;
      codeContent.append(tag);
    } else {
      codeContent.append(part);
    }
  });

  codeDialog.showModal();
  codeContent.scrollTop = 0;
}

document.querySelectorAll("section[id]").forEach((section) => {
  const heading = section.querySelector(".numbered-heading");
  const title = heading.lastChild.textContent;

  // Keep a copy now and remove the spaces that index.html has before each line.
  const html = section.outerHTML.replace(/^ {4}/gm, "");

  const button = document.createElement("button");
  button.type = "button";
  button.className = "view-code";
  button.textContent = "</>";
  button.title = "View code";
  button.setAttribute("aria-label", `View the code of ${title}`);
  button.addEventListener("click", () => showCode(title, html));

  heading.append(button);
});

document.querySelector("#code-close").addEventListener("click", () => codeDialog.close());

// Close when the visitor clicks outside the window.
codeDialog.addEventListener("click", (event) => {
  if (event.target === codeDialog) codeDialog.close();
});
