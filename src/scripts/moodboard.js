// CSS-only loops (the "Your brand" moodboard, the website demo) play only while on screen.
export function initMoodboard() {
  const boards = document.querySelectorAll("[data-moodboard]");
  if (!boards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => target.classList.toggle("is-playing", isIntersecting));
  });

  boards.forEach((board) => observer.observe(board));
}

// The Steering boards repeat to the right: each stage gets a still copy of itself, 110cqw along,
// which the camera reaches at the end of the loop. Run after the guide stills are in place.
export function initRepeats() {
  document.querySelectorAll(".steer .st-stage").forEach((stage) => {
    const copy = document.createElement("div");
    copy.className = "st-copy";
    copy.setAttribute("aria-hidden", "true");
    [...stage.children].forEach((child) => copy.append(child.cloneNode(true)));
    stage.append(copy);
  });
}
