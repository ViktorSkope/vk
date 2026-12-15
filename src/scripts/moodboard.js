// CSS-only loops (the "Your brand" moodboard, the website demo) play only while on screen.
export function initMoodboard() {
  const boards = document.querySelectorAll("[data-moodboard]");
  if (!boards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => target.classList.toggle("is-playing", isIntersecting));
  });

  boards.forEach((board) => observer.observe(board));
}
