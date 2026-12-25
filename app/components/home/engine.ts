/**
 * The home page's living layer, in plain canvas code so it never re-renders React.
 *
 * Thousands of particles write "semperor" in the hero, glitch into "semp404" and back on a loop,
 * scatter around the pointer, drift as dust behind the projects and gather into "hello" above the
 * contact block. The first time the name glitches in a visit, every label on screen scrambles into
 * semp404 for a moment, the particles flicker error red and a small terminal reports the outage.
 * On phones (under 700px) the name is plain type instead, and only its ending glitches into 404.
 *
 * startScene() wires all of that to the markup in <Scene /> and returns a cleanup function.
 */

const TAU = Math.PI * 2;
const GLYPHS = "!<>-_\\/[]{}=+*^?#01$%&@ABCDEFX404";
const VISIT_KEY = "semp404:hacked";
let hackedThisLoad = false;

function hackedThisVisit() {
  if (hackedThisLoad) return true;
  try {
    return window.sessionStorage.getItem(VISIT_KEY) === "1";
  } catch {
    return false;
  }
}
function markHacked() {
  hackedThisLoad = true;
  try {
    window.sessionStorage.setItem(VISIT_KEY, "1");
  } catch {
    /* private mode: once per page load instead */
  }
}

type Ink = { x: number[]; y: number[]; e: number[]; n: number };
type Preview = { c: HTMLCanvasElement; g: CanvasRenderingContext2D; on: boolean; w: number; h: number };

export function startScene(root: HTMLElement): () => void {
  const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector(sel) as T;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };
  const wait = (ms: number) => new Promise<void>((r) => later(r, ms));
  let dead = false;
  let raf = 0;

  const hint = q("#hint");
  if (hint && !fine) hint.textContent = "Touch the letters.";

  // spotlight on the project cards follows the pointer
  const spot = (e: PointerEvent) => {
    const c = (e.target as Element | null)?.closest?.(".card") as HTMLElement | null;
    if (!c) return;
    const b = c.getBoundingClientRect();
    c.style.setProperty("--x", `${e.clientX - b.left}px`);
    c.style.setProperty("--y", `${e.clientY - b.top}px`);
  };
  root.addEventListener("pointermove", spot, { passive: true });

  /* ---------- the hack: every label on screen turns into semp404 for a moment ---------- */
  let hacking = false;
  let hackStart = -1;
  let hackEls: HTMLElement[] = [];
  let hackOrig: string[] = [];
  const pageTitle = document.title;

  function scramble(el: HTMLElement, from: string, to: string, dur: number, delay: number, glyphs = GLYPHS) {
    return new Promise<void>((res) =>
      later(() => {
        const t0s = performance.now();
        const len = Math.max(from.length, to.length);
        const at = Array.from({ length: len }, (_, i) => 0.3 + 0.6 * (i / len) + Math.random() * 0.1);
        const step = (now: number) => {
          if (dead) return res();
          const p = Math.min(1, (now - t0s) / dur);
          let out = "";
          for (let i = 0; i < len; i++)
            out += p >= at[i] ? to[i] || "" : p < 0.12 ? from[i] || "" : glyphs[Math.floor(Math.random() * glyphs.length)];
          el.textContent = out;
          if (p < 1) requestAnimationFrame(step);
          else {
            el.textContent = to;
            res();
          }
        };
        requestAnimationFrame(step);
      }, delay),
    );
  }

  async function typeLine(p: HTMLElement, prompt: boolean, text: string, cls = "") {
    p.className = cls;
    p.textContent = "";
    if (prompt) {
      const d = document.createElement("span");
      d.className = "dim";
      d.textContent = "$ ";
      p.appendChild(d);
    }
    const span = document.createElement("span");
    p.appendChild(span);
    for (let i = 1; i <= text.length && !dead; i++) {
      span.textContent = text.slice(0, i);
      await wait(16 + Math.random() * 14);
    }
  }

  async function hack() {
    if (hacking || reduce.matches) return;
    hacking = true;
    hackStart = performance.now();
    const term = q("#term");
    const lines = Array.from(term.children) as HTMLElement[];
    lines.forEach((p) => {
      p.textContent = "";
      p.className = "";
    });
    hackEls = (Array.from(document.querySelectorAll(".hk")) as HTMLElement[]).filter((e) => {
      const r = e.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
    });
    hackOrig = hackEls.map((e) => e.textContent || "");
    hackEls.forEach((e) => {
      e.style.minWidth = `${e.offsetWidth}px`;
    });
    term.classList.add("on");
    typeLine(lines[0], true, "curl semperor.dev");
    await wait(260);
    if (dead) return;
    document.documentElement.classList.add("hacked");
    const goIn = Promise.all(
      hackEls.map((e, i) =>
        scramble(e, hackOrig[i], hackOrig[i] === hackOrig[i].toUpperCase() ? "SEMP404" : "semp404", 520, 30 + i * 45 + Math.random() * 40),
      ),
    );
    await wait(380);
    if (dead) return;
    document.title = "404 Not Found";
    await typeLine(lines[1], false, "404 Not Found: semperor", "err");
    await goIn;
    await wait(500);
    if (dead) return;
    await typeLine(lines[2], false, "restoring from backup...", "dim");
    await Promise.all(hackEls.map((e, i) => scramble(e, e.textContent || "", hackOrig[i], 480, i * 35)));
    if (dead) return;
    document.documentElement.classList.remove("hacked");
    hackEls.forEach((e) => {
      e.style.minWidth = "";
    });
    document.title = pageTitle;
    await typeLine(lines[3], false, "200 OK. Welcome back.", "ok");
    await wait(1600);
    term.classList.remove("on");
    hackEls = [];
    hacking = false;
  }

  /* ---------- dot preview for the big card ---------- */
  const pvs: Preview[] = (Array.from(root.querySelectorAll("canvas[data-v]")) as HTMLCanvasElement[])
    .map((c) => ({ c, g: c.getContext("2d") as CanvasRenderingContext2D, on: true, w: 0, h: 0 }))
    .filter((p) => p.g);
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      const p = pvs.find((v) => v.c === e.target);
      if (p) p.on = e.isIntersecting;
    }),
  );
  pvs.forEach((p) => io.observe(p.c));
  const HOLE = Array.from({ length: 1700 }, () => {
    const k = Math.random();
    return { r: 1.7 + k * k * 2.8, a: Math.random() * TAU, s: 0.6 + Math.random() * 0.8, b: Math.random() };
  });
  const HALO = Array.from({ length: 420 }, () => ({ a: Math.random() * TAU, r: 1.28 + Math.random() * 0.22, b: Math.random() }));
  // speed of the black hole and of the stars it pulls in. Lower is slower.
  const HOLE_PACE = 0.4;
  const STAR_PACE = 0.45;
  // radius of the hole, from the size of its card
  const holeSize = (w: number, h: number) => Math.min(w, h) * (w > 700 ? 0.17 : 0.14);
  /* The stars behind the page fall into the same black hole. frame() bends their paths towards `sink` and lists the
     ones that have crossed into its card in `caught`, so each star is one dot all the way in. Where a star goes
     under, the ring lights up for a moment. */
  const RING = 160;
  const glow = new Float32Array(RING);
  const sink = { on: 0, x: 0, y: 0, s: 1, left: 0, top: 0, right: 0, bottom: 0 };
  // screen refreshes since the last frame, counted at 60 a second, so a 144 Hz monitor doesn't run faster
  let step = 1, last = 0;
  let caught: { x: number; y: number; a: number; s: number }[] = [];
  const drawCaught = (c: CanvasRenderingContext2D, w: number, h: number, front: boolean) => {
    for (const k of caught) {
      const x = k.x - sink.left, y = k.y - sink.top;
      if (y - h / 2 + (x - w / 2) * 0.06 > 0 !== front) continue;
      c.globalAlpha = k.a;
      c.fillRect(x, y, k.s, k.s);
    }
  };

  function drawPreviews(t: number) {
    for (const p of pvs) {
      if (!p.on) continue;
      const w = p.c.clientWidth, h = p.c.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
      if (w !== p.w || h !== p.h) {
        p.w = w;
        p.h = h;
        p.c.width = Math.round(w * d);
        p.c.height = Math.round(h * d);
      }
      const c = p.g;
      c.setTransform(d, 0, 0, d, 0, 0);
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#fff";
      const tt = reduce.matches ? 3 : t * HOLE_PACE;
      {
        const cx = w / 2, cy = h / 2, S = holeSize(w, h), dot = w > 700 ? 1.6 : 1.3;
        const disk = (front: boolean) => {
          for (const k of HOLE) {
            const a = k.a + (tt * k.s * 0.9) / (k.r * Math.sqrt(k.r));
            const sn = Math.sin(a);
            if (sn > 0 !== front) continue;
            const x = Math.cos(a) * k.r * S, y = sn * k.r * S * 0.17, dop = 0.5 + 0.5 * Math.cos(a);
            c.globalAlpha = (0.25 + 0.75 * dop) * (0.4 + 0.6 * k.b) * (1.1 - (k.r - 1.7) / 3.2);
            c.fillRect(cx + x, cy + y - x * 0.06, dot, dot);
          }
        };
        disk(false);
        drawCaught(c, w, h, false);
        for (const k of HALO) {
          const a = k.a + tt * 0.05, top = Math.sin(a) < 0;
          c.globalAlpha = (top ? 0.75 : 0.35) * (0.4 + 0.6 * k.b);
          c.fillRect(cx + Math.cos(a) * k.r * S, cy + Math.sin(a) * k.r * S * (top ? 0.95 : 0.85), 1.2, 1.2);
        }
        c.globalAlpha = 1;
        c.fillStyle = "#050505";
        c.beginPath();
        c.arc(cx, cy, S * 1.06, 0, TAU);
        c.fill();
        c.fillStyle = "#fff";
        for (let i = 0; i < RING; i++) {
          const a = (i / RING) * TAU, l = glow[i], z = 1.1 + l * 0.9;
          c.globalAlpha = Math.min(1, 0.55 + 0.45 * Math.sin((i - tt * 5.1) * 1.7) + l);
          c.fillRect(cx + Math.cos(a) * S * (1.07 + l * 0.04) - l * 0.4, cy + Math.sin(a) * S * (1.07 + l * 0.04) - l * 0.4, z, z);
          glow[i] = l * 0.93 ** step;
        }
        disk(true);
        drawCaught(c, w, h, true);
      }
      c.globalAlpha = 1;
    }
  }

  /* ---------- the particle field ---------- */
  const cv = q<HTMLCanvasElement>("#field");
  const g = cv?.getContext("2d");
  const h1 = q("#h1");
  const ws = q("#wordSlot"), hs = q("#helloSlot"), im = q("#imagineLink");
  // below 700px the name is plain type (.mark in CSS); particles only drift and write "hello"
  const mark = q("#mark"), mk = mark?.querySelector(".mk") as HTMLElement | null, sfx = mark?.querySelector(".sfx") as HTMLElement | null;
  const phone = window.matchMedia("(max-width: 699px)");
  let wordOn = true;
  if (!g) {
    document.documentElement.classList.add("still");
    return () => {
      dead = true;
      root.removeEventListener("pointermove", spot);
      io.disconnect();
      document.documentElement.classList.remove("still");
    };
  }
  const small = window.innerWidth < 700;
  const N = small ? 2600 : 6000;
  const X = new Float32Array(N), Y = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N);
  const A = new Float32Array(N), DX = new Float32Array(N), DY = new Float32Array(N), DVX = new Float32Array(N), DVY = new Float32Array(N);
  const MAG = new Float32Array(N), PH = new Float32Array(N), SZ = new Float32Array(N), DA = new Float32Array(N);
  const HI = new Int32Array(N), AX = new Float32Array(N), AY = new Float32Array(N), BX = new Float32Array(N), BY = new Float32Array(N);
  const AV = new Uint8Array(N), BV = new Uint8Array(N), GRP = new Uint8Array(N);
  let W = 0, H = 0, hello: Ink = { x: [], y: [], e: [], n: 0 };
  // next/font gives Cal Sans a generated family name, so read it off the heading itself
  const family = getComputedStyle(h1).fontFamily || "sans-serif";
  const font = (px: number) => `600 ${px}px ${family}`;

  function inkCount(w: number, h: number, text: string, x0: number, fs: number) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d") as CanvasRenderingContext2D;
    x.font = font(fs);
    x.fillStyle = "#fff";
    x.textBaseline = "middle";
    x.fillText(text, x0, h / 2 + fs * 0.04);
    const d = x.getImageData(0, 0, w, h).data;
    let f = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 128) f++;
    return f;
  }
  function inkPts(w: number, h: number, text: string, x0: number, fs: number, step: number): Ink {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d") as CanvasRenderingContext2D;
    x.font = font(fs);
    x.fillStyle = "#fff";
    x.textBaseline = "middle";
    x.fillText(text, x0, h / 2 + fs * 0.04);
    const d = x.getImageData(0, 0, w, h).data;
    const on = (i: number, j: number) => i >= 0 && j >= 0 && i < w && j < h && d[(j * w + i) * 4 + 3] > 128;
    const px: number[] = [], py: number[] = [], pe: number[] = [];
    for (let j = step / 2; j < h; j += step)
      for (let i = step / 2; i < w; i += step) {
        const ii = Math.round(i + (Math.random() - 0.5) * step * 0.5), jj = Math.round(j + (Math.random() - 0.5) * step * 0.5);
        if (!on(ii, jj)) continue;
        px.push(ii - w / 2);
        py.push(jj - h / 2);
        pe.push(on(ii - 3, jj) && on(ii + 3, jj) && on(ii, jj - 3) && on(ii, jj + 3) ? 1 : 2);
      }
    return { x: px, y: py, e: pe, n: px.length };
  }
  const shuffled = (n: number) => {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function buildWord(w: number, h: number, x0: number, xs: number, fs: number) {
    const step = Math.max(1.4, Math.sqrt(inkCount(w, h, "semperor", x0, fs) / (N * 0.86)));
    const S = inkPts(w, h, "semp", x0, fs, step), E = inkPts(w, h, "eror", xs, fs, step), F = inkPts(w, h, "404", xs, fs, step);
    const order = shuffled(N);
    const byX = (P: Ink) => Array.from({ length: P.n }, (_, i) => i).sort((a, b) => P.x[a] - P.x[b] || P.y[a] - P.y[b]);
    const eo = byX(E), fo = byX(F), suf = Math.max(E.n, F.n);
    for (let k = 0; k < N; k++) {
      const i = order[k];
      if (k < S.n) {
        AX[i] = BX[i] = S.x[k];
        AY[i] = BY[i] = S.y[k];
        AV[i] = BV[i] = S.e[k];
        GRP[i] = 1;
        continue;
      }
      const j = k - S.n;
      if (j >= suf || !E.n || !F.n) continue;
      GRP[i] = 2;
      // both endings are sorted left to right, so each particle travels from its spot in "eror" to the matching spot in "404"
      const qe = eo[Math.min(E.n - 1, Math.floor((j * E.n) / suf))], qf = fo[Math.min(F.n - 1, Math.floor((j * F.n) / suf))];
      AX[i] = E.x[qe];
      AY[i] = E.y[qe];
      AV[i] = E.e[qe];
      BX[i] = F.x[qf];
      BY[i] = F.y[qf];
      BV[i] = F.e[qf];
    }
  }

  function build() {
    wordOn = !(phone.matches && mk && sfx);
    const r = ws.getBoundingClientRect(), w = Math.max(10, Math.round(r.width)), h = Math.max(10, Math.round(r.height));
    const m = document.createElement("canvas").getContext("2d") as CanvasRenderingContext2D;
    let fs = parseFloat(getComputedStyle(h1).fontSize);
    m.font = font(fs);
    let full = m.measureText("semperor").width;
    if (full > w * 0.96) {
      fs *= (w * 0.96) / full;
      m.font = font(fs);
      full = m.measureText("semperor").width;
    }
    const x0 = (w - full) / 2, xs = x0 + m.measureText("semp").width;
    AV.fill(0);
    BV.fill(0);
    GRP.fill(0);
    if (wordOn) buildWord(w, h, x0, xs, fs);
    const hr = hs.getBoundingClientRect(), hw = Math.max(10, Math.round(hr.width)), hh = Math.max(10, Math.round(hr.height));
    const hfs = Math.min(hh * 0.86, (hw * 0.9) / 2.6);
    const hstep = Math.max(1.4, Math.sqrt(inkCount(hw, hh, "hello", 0, hfs) / (N * 0.72)));
    m.font = font(hfs);
    hello = inkPts(hw, hh, "hello", (hw - m.measureText("hello").width) / 2, hfs, hstep);
    const ho = shuffled(N);
    for (let k = 0; k < N; k++) HI[ho[k]] = k < hello.n ? k : -1;
    // Imagine sits under the end of the name; offsets ignore the type's fade-in, so this holds mid-animation
    const end = wordOn || !mk ? x0 + full : mk.offsetLeft + mk.offsetWidth;
    im.style.left = `${end - im.offsetWidth - fs * 0.02}px`;
    im.style.top = `${h / 2 + fs * 0.42}px`;
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    (g as CanvasRenderingContext2D).setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function seed() {
    for (let i = 0; i < N; i++) {
      X[i] = Math.random() * W;
      Y[i] = Math.random() * H;
      VX[i] = VY[i] = 0;
      A[i] = 0;
      DX[i] = Math.random() * W;
      DY[i] = Math.random() * H;
      DVX[i] = (Math.random() - 0.5) * 0.2;
      DVY[i] = (Math.random() - 0.5) * 0.2;
      MAG[i] = 0.1 + Math.random() * 4;
      PH[i] = Math.random() * TAU;
      SZ[i] = Math.random() < 0.2 ? 1.7 : 1.25;
      DA[i] = Math.random() < 0.28 ? 0.15 + Math.random() * 0.5 : 0;
    }
  }

  let mx = -9999, my = -9999, mxs = 0, mys = 0;
  // the pointer only plays with the background: over a card it does nothing, and stars behind a card ignore it
  const cards = Array.from(root.querySelectorAll(".card"));
  const inside = (b: DOMRect, x: number, y: number) => x > b.left && x < b.right && y > b.top && y < b.bottom;
  const onMove = (e: PointerEvent) => {
    mx = e.clientX;
    my = e.clientY;
  };
  const onOut = (e: PointerEvent) => {
    if (!e.relatedTarget) mx = my = -9999;
  };
  const onTouchEnd = () => later(() => (mx = my = -9999), 400);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onMove, { passive: true });
  document.addEventListener("pointerout", onOut);
  window.addEventListener("touchend", onTouchEnd, { passive: true });

  const hash = (a: number, b: number) => {
    const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  let t0 = performance.now();
  let markEnd = "eror", markGlitch = false, markRed = false;

  // phones: the text ending follows the same loop as the particles, scrambling to 404 and back
  function syncMark(want: string, glitch: boolean, red: boolean) {
    if (!mark || !sfx) return;
    if (want !== markEnd) {
      markEnd = want;
      // narrow glyphs only, so the big type never pokes past the edge of a phone screen
      scramble(sfx, sfx.textContent || "", want, 480, 0, "<>-_/\\[]{}=+*^?!01404");
    }
    if (glitch !== markGlitch) mark.classList.toggle("glitch", (markGlitch = glitch));
    if (red !== markRed) mark.classList.toggle("red", (markRed = red));
  }

  function frame(now: number) {
    const c = g as CanvasRenderingContext2D;
    const t = (now - t0) / 1000, rm = reduce.matches;
    step = last ? Math.max(0, Math.min(3, (now - last) / (1000 / 60))) : 1;
    last = now;
    const pace = STAR_PACE * sink.on * step, drift = step * (1 - 0.5 * sink.on);
    const wr = ws.getBoundingClientRect(), hr = hs.getBoundingClientRect();
    const heroOn = wr.bottom > H * 0.28, helloOn = !heroOn && hr.top < H * 0.82 && hr.bottom > H * 0.05;
    const mode = heroOn ? 1 : helloOn ? 2 : 0;
    const wcx = wr.left + wr.width / 2, wcy = wr.top + wr.height / 2, hcx = hr.left + hr.width / 2, hcy = hr.top + hr.height / 2;
    // the name loops: semperor, glitch, semp404, glitch, semperor
    const cyc = rm ? 0 : Math.max(0, t - 3.2) % 10;
    const showB = cyc >= 4.9 && cyc < 9.9;
    const glitch = !rm && ((cyc >= 4.4 && cyc < 4.95) || (cyc >= 9.4 && cyc < 9.95));
    const gt = Math.floor(t * 18);
    if (!rm && heroOn && cyc >= 4.4 && cyc < 4.9 && !hackedThisVisit()) {
      markHacked();
      hack();
    }
    // error red while the site is hacked, flickering on the way in and out
    const hT = hackStart < 0 ? 99 : (now - hackStart) / 1000;
    const red = hT < 0.25 ? false : hT < 0.75 ? hash(gt, 1) > 0.4 : hT < 2.3 ? true : hT < 3.1 ? hash(gt, 2) > 0.6 : false;
    if (!wordOn) syncMark(!rm && cyc >= 4.4 && cyc < 9.4 ? "404" : "eror", glitch, red);
    const R = small ? 70 : 110, R2 = R * R;
    // cards within reach of the pointer. Read every frame, since scrolling moves them under a still mouse
    const near = mx < -9000 ? [] : cards.map((e) => e.getBoundingClientRect())
      .filter((b) => mx > b.left - R && mx < b.right + R && my > b.top - R && my < b.bottom + R);
    const play = mx > -9000 && !near.some((b) => inside(b, mx, my));
    if (play) {
      mxs += (mx - W / 2 - mxs) * 0.05;
      mys += (my - H / 2 - mys) * 0.05;
    }
    // the hole pulls while its card is on screen and the stars are free to drift
    const holePv = pvs.find((p) => p.c.dataset.v === "hole");
    const pr = holePv?.c.getBoundingClientRect();
    const seen = !!pr && pr.width > 0 && mode === 0 && !rm && pr.bottom > pr.height * 0.35 && pr.top < H - pr.height * 0.35;
    sink.on += ((seen ? 1 : 0) - sink.on) * 0.03 * step;
    if (sink.on < 0.004) sink.on = 0;
    if (pr) {
      sink.x = pr.left + pr.width / 2;
      sink.y = pr.top + pr.height / 2;
      sink.s = holeSize(pr.width, pr.height);
      sink.left = pr.left;
      sink.top = pr.top;
      sink.right = pr.right;
      sink.bottom = pr.bottom;
    }
    caught = [];
    c.clearRect(0, 0, W, H);
    c.fillStyle = red ? "#ff3b4e" : "#fff";
    for (let i = 0; i < N; i++) {
      DX[i] += DVX[i] * drift;
      DY[i] += DVY[i] * drift;
      if (DX[i] < -10) DX[i] += W + 20; else if (DX[i] > W + 10) DX[i] -= W + 20;
      if (DY[i] < -10) DY[i] += H + 20; else if (DY[i] > H + 10) DY[i] -= H + 20;
      let tx: number, ty: number, ta: number, k = 0.055, damp = 0.82;
      const v = showB ? BV[i] : AV[i], hi = HI[i];
      if (mode === 1 && v) {
        tx = wcx + (showB ? BX[i] : AX[i]);
        ty = wcy + (showB ? BY[i] : AY[i]);
        ta = v === 2 ? 1 : 0.62;
        if (glitch && GRP[i] === 2) {
          const band = Math.floor(ty / 7);
          if (hash(band, gt) > 0.55) tx += (hash(band + 9, gt) - 0.5) * 70;
          k = 0.2;
          damp = 0.6;
          ta = hash(i, gt) > 0.3 ? 1 : 0.2;
        } else if (glitch && GRP[i] === 1) {
          const band = Math.floor(ty / 9);
          if (hash(band, gt) > 0.85) tx += (hash(band, gt + 3) - 0.5) * 14;
        }
      } else if (mode === 2 && hi >= 0) {
        tx = hcx + hello.x[hi];
        ty = hcy + hello.y[hi];
        ta = hello.e[hi] === 2 ? 0.95 : 0.55;
      } else {
        let loose = 1;
        if (sink.on && DA[i]) {
          const rx = DX[i] - sink.x, ry = DY[i] - sink.y, d = Math.hypot(rx, ry) + 0.01, far = d / sink.s;
          // near: 0 out on the page, 1 at the ring. Close in, paths flatten into the disk and turn faster than they fall
          const near = Math.max(0, 1 - far / 7), sq = 1 - 0.8 * near ** 0.7, e = Math.hypot(rx, ry / sq) + 0.01;
          const fall = (0.07 + 0.6 / (1 + (far * 0.16) ** 2)) * (0.6 + MAG[i] * 0.2) * (1 - 0.55 * near) * pace;
          const turn = (0.1 + 2.1 * near ** 1.3) * pace;
          DX[i] += (-rx / d) * fall + (-ry / sq / e) * turn;
          DY[i] += (-ry / d) * fall + ((rx * sq) / e) * turn - ry * 0.012 * near * pace;
          loose = 1 - sink.on * (1 - Math.min(1, far / 12));
          if (e < sink.s * 1.25) {
            // swallowed: light the ring there, and let a new star fade in somewhere else on the page
            const at = Math.round((Math.atan2(ry, rx) / TAU + 1) * RING);
            for (let j = -4; j <= 4; j++) glow[(at + j + RING) % RING] = Math.min(1, glow[(at + j + RING) % RING] + 0.55 * (1 - Math.abs(j) / 5));
            // (the more outward of two random spots, so the edges of the page never run empty)
            const x1 = Math.random() * W, y1 = Math.random() * H, x2 = Math.random() * W, y2 = Math.random() * H;
            const one = Math.abs(x1 - W / 2) > Math.abs(x2 - W / 2);
            X[i] = DX[i] = one ? x1 : x2;
            Y[i] = DY[i] = one ? y1 : y2;
            VX[i] = VY[i] = A[i] = 0;
          }
        }
        tx = DX[i] + (mxs / (50 / MAG[i])) * loose;
        ty = DY[i] + (mys / (50 / MAG[i])) * loose;
        // dust dims while particles write a word; on phones the hero has no particle word, so it stays full
        ta = DA[i] * (mode === 2 || (mode === 1 && wordOn) ? 0.6 : 1);
        k = 0.012;
        damp = 0.9;
      }
      if (!rm && ta > 0.5 && !glitch) {
        tx += Math.sin(t * 1.3 + PH[i]) * 0.5;
        ty += Math.cos(t * 1.1 + PH[i] * 1.7) * 0.5;
      }
      let ax = (tx - X[i]) * k, ay = (ty - Y[i]) * k;
      const dx = X[i] - mx, dy = Y[i] - my, d2 = dx * dx + dy * dy;
      if (play && d2 < R2 && !near.some((b) => inside(b, X[i], Y[i]))) {
        const d = Math.sqrt(d2) + 0.01, f = 1 - d / R, s2 = f * f * 7;
        ax += (dx / d) * s2 - (dy / d) * s2 * 0.55;
        ay += (dy / d) * s2 + (dx / d) * s2 * 0.55;
      }
      const dm = rm ? 0.7 : damp;
      VX[i] = (VX[i] + ax) * dm;
      VY[i] = (VY[i] + ay) * dm;
      X[i] += VX[i];
      Y[i] += VY[i];
      A[i] += (ta - A[i]) * (rm ? 1 : glitch ? 0.5 : 0.06);
      if (A[i] < 0.02 || X[i] < -4 || Y[i] < -4 || X[i] > W + 4 || Y[i] > H + 4) continue;
      const sp = Math.min(1, (VX[i] * VX[i] + VY[i] * VY[i]) * 0.02);
      c.globalAlpha = Math.min(1, A[i] * (rm ? 1 : 0.88 + 0.12 * Math.sin(t * 2 + PH[i] * 3)) + sp * 0.3);
      if (sink.on && X[i] > sink.left && X[i] < sink.right && Y[i] > sink.top && Y[i] < sink.bottom) {
        // this one is over the black hole's card, which draws it itself
        caught.push({ x: X[i], y: Y[i], a: c.globalAlpha * Math.min(1, 0.5 + sink.on), s: SZ[i] });
        continue;
      }
      c.fillRect(X[i], Y[i], SZ[i], SZ[i]);
    }
    c.globalAlpha = 1;
    drawPreviews(t);
    raf = requestAnimationFrame(frame);
  }

  let started = false;
  const go = () => {
    if (started || dead) return;
    started = true;
    t0 = performance.now();
    resize();
    build();
    seed();
    if (reduce.matches) {
      const r = ws.getBoundingClientRect();
      for (let i = 0; i < N; i++)
        if (AV[i]) {
          X[i] = r.left + r.width / 2 + AX[i];
          Y[i] = r.top + r.height / 2 + AY[i];
        }
    }
    raf = requestAnimationFrame(frame);
  };
  let rt: ReturnType<typeof setTimeout> | undefined;
  const onResize = () => {
    if (rt) clearTimeout(rt);
    rt = setTimeout(() => {
      if (!started) return;
      resize();
      build();
    }, 150);
  };
  window.addEventListener("resize", onResize);
  if (document.fonts?.load) {
    Promise.race([document.fonts.load(font(100)), new Promise((r) => setTimeout(r, 1500))]).then(go, go);
  } else go();

  return () => {
    dead = true;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    if (rt) clearTimeout(rt);
    io.disconnect();
    root.removeEventListener("pointermove", spot);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onMove);
    document.removeEventListener("pointerout", onOut);
    window.removeEventListener("touchend", onTouchEnd);
    window.removeEventListener("resize", onResize);
    // leaving mid-hack: put every label and the tab title back
    document.documentElement.classList.remove("hacked");
    hackEls.forEach((e, i) => {
      e.textContent = hackOrig[i];
      e.style.minWidth = "";
    });
    if (hacking) document.title = pageTitle;
  };
}
