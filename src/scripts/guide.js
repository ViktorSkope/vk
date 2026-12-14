// Brand guide notebook: rests on its cover, and flips through its pages while the pointer is on it.
// On touch screens there is no hover, so it flips on its own while it is in view.
const FLIP_MS = 650;
const AUTO_MS = 1400;

export function initGuides() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover)");

  document.querySelectorAll("[data-guide]").forEach((guide) => {
    const pages = [...guide.querySelectorAll(".guide__page")];
    if (pages.length < 2) return;

    let index = 0;
    let timer = null;

    const show = (next) => {
      pages[index].classList.remove("is-shown");
      index = next;
      pages[index].classList.add("is-shown");
    };

    const stop = () => {
      clearInterval(timer);
      timer = null;
      show(0);
    };

    // Hover skips the cover: the first page shows at once, then the rest loop
    const flip = () => {
      if (timer || reduced.matches) return;
      show(1);
      timer = setInterval(() => show(index + 1 < pages.length ? index + 1 : 1), FLIP_MS);
    };

    guide.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") flip();
    });
    guide.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse") stop();
    });
    guide.addEventListener("focus", () => {
      if (guide.matches(":focus-visible")) flip();
    });
    guide.addEventListener("blur", stop);

    // Touch: the cover is part of the loop, at a reading pace
    if (!canHover.matches && "IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        if (reduced.matches) return;
        if (entry.isIntersecting && !timer) {
          timer = setInterval(() => show((index + 1) % pages.length), AUTO_MS);
        } else if (!entry.isIntersecting && timer) {
          stop();
        }
      }, { threshold: 0.6 }).observe(guide);
    }
  });
}
