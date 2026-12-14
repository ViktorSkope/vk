// Connections graph, ported from connections.html, drawn into any canvas[data-connections] as a band of connections.
// A seeded network of hubs, leaves, pairs and loose dust, laid out once with a force simulation.
// Nodes breathe gently and part around the pointer. Runs only while the canvas is on screen.

const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

function buildGraph() {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rint = (a, b) => a + Math.floor(rand() * (b - a + 1));

  const nodes = [];
  const edges = [];
  const add = (kind) => {
    const n = { id: nodes.length, kind, deg: 0, x: (rand() - 0.5) * 2, y: (rand() - 0.5) * 2 };
    nodes.push(n);
    return n;
  };
  const link = (a, b) => {
    edges.push([a.id, b.id]);
    a.deg++;
    b.deg++;
  };
  const star = (hub, count) => {
    for (let i = 0; i < count; i++) link(hub, add("leaf"));
  };

  const core = add("hub");
  star(core, 130);
  const hubs = [core];
  for (let i = 0; i < 14; i++) {
    const h = add("hub");
    star(h, rint(6, 26));
    link(h, rand() < 0.5 ? core : hubs[rint(0, hubs.length - 1)]);
    hubs.push(h);
  }
  for (let i = 0; i < 22; i++) {
    const h = add("hub");
    star(h, rint(2, 7));
    link(h, hubs[rint(0, hubs.length - 1)]);
    if (rand() < 0.3) link(h, hubs[rint(0, hubs.length - 1)]);
  }
  for (let i = 0; i < 60; i++) {
    const a = nodes[rint(1, nodes.length - 1)];
    const b = nodes[rint(1, nodes.length - 1)];
    if (a !== b) link(a, b);
  }
  for (let i = 0; i < 9; i++) star(add("hub"), rint(3, 9));
  for (let i = 0; i < 26; i++) link(add("leaf"), add("leaf"));
  for (let i = 0; i < 130; i++) add("lone");

  // Offline force layout
  const N = nodes.length;
  const vx = new Float32Array(N);
  const vy = new Float32Array(N);
  for (const n of nodes) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 300;
    n.x = Math.cos(a) * r;
    n.y = Math.sin(a) * r;
  }
  for (let it = 0, alpha = 1; it < 360; it++, alpha *= 0.988) {
    for (let i = 0; i < N; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < N; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        let d2 = dx * dx + dy * dy;
        if (d2 > 160 * 160) continue;
        if (d2 < 9) d2 = 9;
        const f = (22 * alpha) / d2;
        vx[i] += dx * f;
        vy[i] += dy * f;
        vx[j] -= dx * f;
        vy[j] -= dy * f;
      }
    }
    for (const [ai, bi] of edges) {
      const a = nodes[ai];
      const b = nodes[bi];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.01;
      const rest = 14 + 2.2 * Math.sqrt(Math.min(a.deg, b.deg));
      const f = ((d - rest) / d) * 0.3 * alpha;
      vx[ai] += dx * f;
      vy[ai] += dy * f;
      vx[bi] -= dx * f;
      vy[bi] -= dy * f;
    }
    for (let i = 0; i < N; i++) {
      const n = nodes[i];
      vx[i] -= n.x * 0.012 * alpha;
      vy[i] -= n.y * 0.012 * alpha;
      vx[i] *= 0.6;
      vy[i] *= 0.6;
      const s = Math.hypot(vx[i], vy[i]);
      if (s > 12) {
        vx[i] *= 12 / s;
        vy[i] *= 12 / s;
      }
      n.x += vx[i];
      n.y += vy[i];
    }
  }

  // Normalise into a unit disc, ignoring the furthest outliers
  const radii = nodes.map((n) => Math.hypot(n.x, n.y)).sort((a, b) => a - b);
  const maxR = radii[Math.floor(radii.length * 0.985)];
  for (const n of nodes) {
    n.ux = n.x / maxR;
    n.uy = n.y / maxR;
    n.ph = rand() * Math.PI * 2;
    n.sp = 0.3 + rand() * 0.5;
  }
  return { nodes, edges };
}

// Band colours, left to right: accent yellow, the light tint, a light slate
const RIM = [
  [0, [245, 185, 0]],
  [0.5, [241, 240, 246]],
  [1, [143, 155, 184]],
];
const rimColor = (t) => {
  const i = t < 0.5 ? 0 : 1;
  const [t0, a] = RIM[i];
  const [t1, b] = RIM[i + 1];
  const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
  return [0, 1, 2].map((j) => Math.round(a[j] + (b[j] - a[j]) * k));
};

// The graph is stretched into a band that runs irregularly from left to right, like a nerve:
// it wanders, swells and pinches, but every node stays linked to its neighbours.
function run(canvas) {
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const { nodes, edges } = buildGraph();
  const R_PUSH = 110;
  const PUSH = 26;

  let W = 0;
  let H = 0;
  let spinePath = [];

  // Centre line of the band and its half-thickness at each point across the canvas
  const spine = (u) => H * (0.5 + 0.17 * Math.sin(u * Math.PI * 2.2 + 0.6) + 0.07 * Math.sin(u * Math.PI * 5.4 + 1.9));
  const thickness = (u) => Math.min(150, H * 0.32) * (0.45 + 0.55 * Math.pow(Math.sin(u * Math.PI * 1.7 + 2.3), 2));

  const fit = () => {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = box.width;
    H = box.height;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    for (const n of nodes) {
      // Spread the dense middle of the graph out so the band reaches both edges
      const xs = Math.sign(n.ux) * Math.pow(Math.min(1.06, Math.abs(n.ux)), 0.72);
      const u = 0.5 + xs * 0.5;
      n.hx = u * W;
      n.hy = spine(u) + Math.max(-1.1, Math.min(1.1, n.uy)) * thickness(u);
      n.col = rimColor(Math.min(1, Math.max(0, u)));
      n.edge = Math.min(1, Math.abs(n.uy));
      if (n.px === undefined) {
        n.px = n.hx;
        n.py = n.hy;
        n.vx = 0;
        n.vy = 0;
      }
    }

    spinePath = [];
    for (let x = 0; x <= W; x += 8) spinePath.push([x, spine(x / W)]);
  };

  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, on: false, s: 0 };
  canvas.addEventListener("pointermove", (e) => {
    const box = canvas.getBoundingClientRect();
    mouse.tx = e.clientX - box.left;
    mouse.ty = e.clientY - box.top;
    if (!mouse.on) {
      mouse.x = mouse.tx;
      mouse.y = mouse.ty;
    }
    mouse.on = true;
  });
  canvas.addEventListener("pointerleave", () => {
    mouse.on = false;
  });

  const draw = (time) => {
    mouse.x += (mouse.tx - mouse.x) * 0.25;
    mouse.y += (mouse.ty - mouse.y) * 0.25;
    mouse.s += ((mouse.on ? 1 : 0) - mouse.s) * 0.08;
    const still = reduced.matches;

    for (const n of nodes) {
      const ax = n.hx + (still ? 0 : Math.cos(time * n.sp + n.ph) * 1.4);
      const ay = n.hy + (still ? 0 : Math.sin(time * n.sp * 0.9 + n.ph) * 1.4);
      let tx = ax;
      let ty = ay;
      const dx = ax - mouse.x;
      const dy = ay - mouse.y;
      const d = Math.hypot(dx, dy);
      if (!still && d < R_PUSH && d > 0.01) {
        const k = 1 - d / R_PUSH;
        const f = k * k * (3 - 2 * k) * PUSH * mouse.s;
        tx += (dx / d) * f;
        ty += (dy / d) * f;
      }
      n.vx = (n.vx + (tx - n.px) * 0.09) * 0.78;
      n.vy = (n.vy + (ty - n.py) * 0.09) * 0.78;
      n.px += n.vx;
      n.py += n.vy;
      n.glow = d < R_PUSH ? (1 - d / R_PUSH) * mouse.s : 0;
      // Brightest along the middle of the band, fading towards its edges
      n.fade = 1 - n.edge * 0.6;
    }

    ctx.clearRect(0, 0, W, H);

    // A soft glow along the middle of the band
    const glow = ctx.createLinearGradient(0, 0, W, 0);
    RIM.forEach(([stop, c]) => glow.addColorStop(stop, rgba(c, 0.05)));
    ctx.strokeStyle = glow;
    ctx.lineWidth = Math.min(90, H * 0.2);
    ctx.lineCap = "round";
    ctx.beginPath();
    spinePath.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();

    ctx.lineWidth = 0.6;
    for (const [ai, bi] of edges) {
      const a = nodes[ai];
      const b = nodes[bi];
      const g = Math.max(a.glow, b.glow);
      ctx.strokeStyle = rgba(a.col, (0.16 + g * 0.45) * Math.min(a.fade, b.fade));
      ctx.beginPath();
      ctx.moveTo(a.px, a.py);
      ctx.lineTo(b.px, b.py);
      ctx.stroke();
    }
    for (const n of nodes) {
      const r = (n.kind === "hub" ? 1.6 + Math.min(Math.sqrt(n.deg) * 0.35, 2.6) : 1.4) + n.glow * 1.2;
      ctx.beginPath();
      ctx.arc(n.px, n.py, r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(n.col, (n.kind === "leaf" ? 0.8 : 0.55) * n.fade + n.glow * 0.3);
      ctx.fill();
    }
  };

  let raf = 0;
  const loop = (t) => {
    draw(t / 1000);
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!raf) raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  fit();
  new ResizeObserver(() => {
    fit();
    if (!raf) draw(performance.now() / 1000);
  }).observe(canvas);
  new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(canvas);
}

// The layout takes a moment to compute, so it is built only when the canvas is about to come into view
export function initConnections() {
  document.querySelectorAll("canvas[data-connections]").forEach((canvas) => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run(canvas);
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(canvas);
  });
}
