// "Your recipe book": the pages of the Blindspot guide flow past diagonally, one after another.
// The guide lives in a <template> (it isn't shown anywhere else) and its pages are cloned from it.
// The flow plays only while on screen.
export function initRecipeFlow() {
  const flows = document.querySelectorAll("[data-recipe-flow]");
  if (!flows.length) return;

  const books = [];
  document.querySelectorAll("template[data-guide-pages]").forEach((tpl) => {
    books.push({ theme: `guide--${tpl.dataset.guidePages}`, pages: [...tpl.content.querySelectorAll(".guide__page")] });
  });

  const pages = books.flatMap(({ theme, pages }) => pages.map((page) => ({ theme, page })));
  if (!pages.length) return;

  flows.forEach((flow) => {
    pages.forEach(({ theme, page }, i) => {
      const card = document.createElement("div");
      card.className = "rf-card";
      card.style.setProperty("--i", i);

      const sheet = document.createElement("div");
      sheet.className = `guide rf-sheet ${theme}`.trim();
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
