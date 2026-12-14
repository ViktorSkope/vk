// The "Your brand" moodboard loops only while it is on screen.
export function initMoodboard() {
  const boards = document.querySelectorAll("[data-moodboard]");
  if (!boards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => target.classList.toggle("is-playing", isIntersecting));
  });

  boards.forEach((board) => observer.observe(board));
}
