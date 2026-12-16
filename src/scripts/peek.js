// "Your website or product": a quick peek at the Blindspot app. A note is written down, then
// later someone asks about it and Blindspot recalls it. @people and /projects
// turn into tags as they are typed, as they do in the app. Plays only while on screen, then loops.
// The lines come from Blindspot's own landing page.

const NOTE = "@Vanessa will hand out the tickets for the /vancouver-convention-26. Ask for an extra copy for @Miles";
const ASK = "Anything I need to point out about /vancouver-convention-26 today?";
const ANSWER = "Yes. Vanessa is handing out tickets for the /vancouver-convention-26. Make sure you pick up an extra pair for Miles!";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const between = (min, max) => min + Math.random() * (max - min);

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// @name and /project become tags; the rest stays plain text
function withTags(text) {
  return escape(text).replace(/(^|\s)([@/][\w-]+)/g, (_, space, tag) => {
    const kind = tag.startsWith("@") ? "at" : "slash";
    return `${space}<span class="pk-tag pk-tag--${kind}">${tag}</span>`;
  });
}

function bubble(className, html) {
  const el = document.createElement("div");
  el.className = className;
  el.innerHTML = html;
  return el;
}

export function initPeek() {
  document.querySelectorAll("[data-peek]").forEach((root) => {
    const feed = root.querySelector("[data-peek-feed]");
    const desk = root.querySelector("[data-peek-desk]");
    root.querySelectorAll("[data-peek-chips]").forEach((note) => {
      const time = note.querySelector("time");
      note.innerHTML = withTags(note.firstChild.textContent);
      if (time) note.append(time);
    });
    const baseNotes = feed.children.length;

    const noteCard = () => bubble("pk-note pk-in", `${withTags(NOTE)}<time>Thu, 4:24 PM</time>`);
    const finished = () => {
      feed.append(noteCard());
      feed.append(bubble("pk-q", withTags(ASK)), bubble("pk-a", withTags(ANSWER)));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finished();
      return;
    }

    let onScreen = false;
    let resume = null;
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen && resume) {
        resume();
        resume = null;
      }
    }).observe(root);
    const whenOnScreen = () => (onScreen ? null : new Promise((resolve) => (resume = resolve)));

    async function type(field, text) {
      field.parentElement.classList.add("is-typing");
      for (let i = 1; i <= text.length; i++) {
        await whenOnScreen();
        await wait(text[i - 1] === " " ? between(40, 90) : between(22, 55));
        field.innerHTML = withTags(text.slice(0, i));
      }
      await wait(380);
      const input = field.parentElement;
      input.classList.add("is-sending");
      await wait(160);
      input.classList.remove("is-sending", "is-typing");
      field.textContent = "";
    }

    (async () => {
      for (;;) {
        while (feed.children.length > baseNotes) feed.lastElementChild.remove();
        root.classList.remove("is-fading");
        await wait(700);

        // Write the note
        await whenOnScreen();
        await type(desk, NOTE);
        feed.append(noteCard());
        await wait(1100);

        // Later: ask, and Blindspot recalls it
        await whenOnScreen();
        await type(desk, ASK);
        feed.append(bubble("pk-q pk-in", withTags(ASK)));
        await wait(450);
        const dots = bubble("pk-dots pk-in", "<span></span><span></span><span></span>");
        feed.append(dots);
        await wait(1200);
        dots.replaceWith(bubble("pk-a pk-in", withTags(ANSWER)));

        await wait(3800);
        root.classList.add("is-fading");
        await wait(400);
      }
    })();
  });
}
