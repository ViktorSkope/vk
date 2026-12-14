// "Your recipe book": the pages of the Art with Everyone guide (the one in the offer panel)
// flow past diagonally, one after another. The pages are cloned from that guide, so there is
// one copy of the content. The flow plays only while on screen.
export function initRecipeFlow() {
  const flows = document.querySelectorAll("[data-recipe-flow]");
  const source = document.querySelector("[data-guide]");
  if (!flows.length || !source) return;

  const pages = [...source.querySelectorAll(".guide__page")];

  flows.forEach((flow) => {
    pages.forEach((page, i) => {
      const card = document.createElement("div");
      card.className = "rf-card";
      card.style.setProperty("--i", i);

      const sheet = document.createElement("div");
      sheet.className = "guide rf-sheet";
      const clone = page.cloneNode(true);
      clone.classList.add("is-shown");
      clone.querySelectorAll("img").forEach((img) => (img.loading = "lazy"));
      sheet.append(clone);

      card.append(sheet);
      flow.append(card);
    });
    flow.style.setProperty("--n", pages.length);

    new IntersectionObserver(([entry]) => {
      flow.classList.toggle("is-playing", entry.isIntersecting);
    }).observe(flow);
  });
}
