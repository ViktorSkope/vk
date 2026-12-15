// "Your recipe book": a terminal where a prompt is typed by hand, then the agent answers line by
// line from the recipe book. Colour codes get a swatch (and their colour, when it reads on the
// dark screen) the moment they are finished. Plays only while on screen, then loops.

const PARTS = /(#[0-9a-fA-F]{6}\b)|("[^"]*")|([├└] )/g;
const PART_KINDS = ["hex", "string", "tree"];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const between = (min, max) => min + Math.random() * (max - min);

function parseLine(line) {
  if (line.startsWith("> ")) return { type: "prompt", segments: [{ text: "> ", kind: "caret-mark" }, { text: line.slice(2), kind: "prompt" }] };
  const type = line.startsWith("●") ? "step" : line.startsWith("✓") ? "done" : "detail";
  const segments = [];
  let rest = line;
  if (type !== "detail") {
    segments.push({ text: line.slice(0, 2), kind: type });
    rest = line.slice(2);
  }
  let last = 0;
  for (const match of rest.matchAll(PARTS)) {
    if (match.index > last) segments.push({ text: rest.slice(last, match.index), kind: "plain" });
    segments.push({ text: match[0], kind: PART_KINDS[match.slice(1).findIndex(Boolean)] });
    last = match.index + match[0].length;
  }
  if (last < rest.length) segments.push({ text: rest.slice(last), kind: "plain" });
  return { type, segments };
}

// Ink-dark colours keep the light text, so they stay readable. The swatch still shows them
function readable(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 90;
}

function segmentEl(segment) {
  const span = document.createElement("span");
  span.className = `cli__seg cli__seg--${segment.kind}`;
  return span;
}

function finish(span, segment) {
  if (segment.kind !== "hex") return;
  const swatch = document.createElement("span");
  swatch.className = "cli__swatch";
  swatch.style.background = segment.text;
  span.after(swatch);
  if (readable(segment.text)) span.style.color = segment.text;
}

function lineEl(type) {
  const line = document.createElement("div");
  line.className = `cli__line cli__line--${type}`;
  return line;
}

function renderStatic(text, lines) {
  lines.forEach(({ type, segments }) => {
    const line = lineEl(type);
    text.append(line);
    segments.forEach((segment) => {
      const span = segmentEl(segment);
      span.textContent = segment.text;
      line.append(span);
      finish(span, segment);
    });
  });
}

async function play(screen, text, lines) {
  const caret = document.createElement("span");
  caret.className = "cli__caret";

  let onScreen = false;
  let resume = null;
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen && resume) {
      resume();
      resume = null;
    }
  }).observe(screen);
  const whenOnScreen = () => (onScreen ? null : new Promise((resolve) => (resume = resolve)));

  // Keeps the newest line in view once the answer outgrows the window
  const padding = parseFloat(getComputedStyle(text).paddingBottom);
  const follow = () => {
    const bottom = caret.offsetTop + caret.offsetHeight + padding;
    text.style.transform = `translateY(${-Math.max(0, bottom - screen.clientHeight)}px)`;
  };

  for (;;) {
    text.replaceChildren();
    text.style.transform = "";
    screen.classList.remove("is-fading");

    for (const { type, segments } of lines) {
      const line = lineEl(type);
      text.append(line);
      line.append(caret);
      follow();
      await whenOnScreen();

      if (type === "prompt") {
        // Typed by a person: uneven, with a pause before sending
        caret.before(Object.assign(segmentEl(segments[0]), { textContent: segments[0].text }));
        await wait(700);
        const span = segmentEl(segments[1]);
        const typed = document.createTextNode("");
        span.append(typed);
        caret.before(span);
        for (const character of segments[1].text) {
          await whenOnScreen();
          await wait(character === " " ? between(40, 90) : between(30, 80));
          typed.appendData(character);
        }
        await wait(650);
        line.classList.add("is-sent");
        await wait(350);
        continue;
      }

      // Written by the agent: streams in quickly, a line at a time
      await wait(type === "step" || type === "done" ? 420 : 160);
      for (const segment of segments) {
        const span = segmentEl(segment);
        const typed = document.createTextNode("");
        span.append(typed);
        caret.before(span);
        for (let i = 0; i < segment.text.length; i += 3) {
          await wait(14);
          typed.appendData(segment.text.slice(i, i + 3));
        }
        finish(span, segment);
      }
      follow();
    }

    await wait(3200);
    screen.classList.add("is-fading");
    await wait(300);
  }
}

export function initCli() {
  document.querySelectorAll("[data-cli]").forEach((screen) => {
    const lines = screen.textContent.trim().split("\n").map(parseLine);
    const text = document.createElement("div");
    text.className = "cli__text";
    screen.replaceChildren(text);
    screen.classList.add("is-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) renderStatic(text, lines);
    else play(screen, text, lines);
  });
}

// A still of one guide page, cloned from the guide's <template> so it stays in step with it
export function initGuideStills() {
  document.querySelectorAll("[data-guide-still]").forEach((frame) => {
    const name = frame.dataset.guideStill;
    const tpl = document.querySelector(`template[data-guide-pages="${name}"]`);
    const page = tpl?.content.querySelector(`.guide__page[data-section="${frame.dataset.page}"]`);
    if (!page) return;
    const sheet = document.createElement("div");
    sheet.className = `guide guide--${name}`;
    const clone = page.cloneNode(true);
    clone.classList.add("is-shown");
    clone.querySelectorAll("img").forEach((img) => (img.loading = "lazy"));
    sheet.append(clone);
    frame.append(sheet);
  });
}
