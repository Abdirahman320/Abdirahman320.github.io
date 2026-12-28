/* ==========================================================================
   contact.js: email window and the time in Mogadishu
   ========================================================================== */

/* Email window ----------------------------------------------------------- */

// A plain email link does nothing on computers without an email app,
// so the button offers Gmail, the email app or copying the address.
const emailDialog = document.querySelector("#email-dialog");

document.querySelectorAll('.contact a[href^="mailto:"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    emailDialog.showModal();
  });
});

document.querySelector("#email-close").addEventListener("click", () => emailDialog.close());

// Close when the visitor clicks outside the window.
emailDialog.addEventListener("click", (event) => {
  if (event.target === emailDialog) emailDialog.close();
});

const EMAIL = "abdirahmanmuuse033@gmail.com";
const copyButton = document.querySelector("#copy-email");
const copyLabel = copyButton.textContent;

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyButton.textContent = "Address copied";
  } catch {
    copyButton.textContent = "Please copy it by hand";
  }

  setTimeout(() => {
    copyButton.textContent = copyLabel;
  }, 2000);
});

/* Time in Mogadishu ------------------------------------------------------ */

// Somalia is always 3 hours ahead of UTC. It has no summer time.
const MOGADISHU_OFFSET = 3 * 60;

const localTime = document.querySelector("#local-time");

function describeDifference(minutes) {
  const hours = Math.abs(minutes) / 60;
  const unit = hours === 1 ? "hour" : "hours";
  return `${hours} ${unit} ${minutes > 0 ? "ahead of" : "behind"} you`;
}

function updateLocalTime() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-GB", {
    timeZone: "Africa/Mogadishu",
    hour: "2-digit",
    minute: "2-digit",
  });

  // getTimezoneOffset() is negative for places ahead of UTC.
  const difference = MOGADISHU_OFFSET + now.getTimezoneOffset();

  // Visitors in the same time zone only see the time.
  const comparison = difference === 0 ? "" : `, ${describeDifference(difference)}`;

  localTime.textContent = `It's ${time} in Mogadishu${comparison}.`;
  localTime.hidden = false;
}

updateLocalTime();
setInterval(updateLocalTime, 10_000);
