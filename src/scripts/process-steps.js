// How we work: the step list stays in place while the chapters scroll past it.
// The step whose chapter is under the reading line (40% down the window) is the current one.
export function initProcessSteps() {
  const section = document.querySelector("[data-process]");
  if (!section) return;

  const links = [...section.querySelectorAll(".process__steps a")];
  const chapters = links.map((link) => document.querySelector(link.getAttribute("href")));
  if (chapters.some((chapter) => !chapter)) return;

  let current = -1;
  const setCurrent = (index) => {
    if (index === current) return;
    current = index;
    links.forEach((link, i) => {
      link.classList.toggle("is-current", i === index);
      if (i === index) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  };

  let queued = false;
  const update = () => {
    queued = false;
    const line = window.innerHeight * 0.4;
    let index = 0;
    chapters.forEach((chapter, i) => {
      if (chapter.getBoundingClientRect().top <= line) index = i;
    });
    setCurrent(index);
  };

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  update();
}
