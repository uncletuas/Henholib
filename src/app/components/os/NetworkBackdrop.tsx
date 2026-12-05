
/**
 * The background of the public site: a living map of Africa, with the care around a
 * point lighting up the way the Loopital app lights up the facilities near you.
 *
 * ## What the owner asked for
 *
 * "Make that animated map the background of the website, and make it lively or
 * interactive. Don't link African countries to Nigeria; show healthcare facility
 * locations, highlighting the facilities in the position of scroll or cursor movement,
 * the way the Loopital app highlights facilities in a location. Exciting, but it must
 * not pose a challenge to visitors."
 *
 * ## How it behaves
 *
 * A fixed canvas behind everything. The continent is a faint field of dots; health
 * facilities are scattered over it where people live. A "near you" lens sits somewhere
 * on the map, and every facility inside it lights up green, with the nearest one given a
 * pulsing pin, which is the app's "11 places within 15 km" made visible.
 *
 *   - With a mouse, the lens follows the cursor, eased so it glides rather than snaps.
 *   - When the cursor rests (or there is no cursor, on a phone), the lens travels the
 *     continent as the page scrolls, city to city, starting and ending in Lagos.
 *   - A section marked `data-map-focus="lat,lng"` takes the lens to that place and brings
 *     the whole map forward while it is on screen. The network section uses this.
 *
 * ## Why it does not get in the way
 *
 *   - `pointer-events: none`, `aria-hidden`, and nothing in the tab order: it can never
 *     take a click, a focus or a screen reader's attention from the page.
 *   - Low contrast by design. The land is dots at a few percent opacity, so text set
 *     over it reads exactly as it does on plain white.
 *   - The static layer (the land) is drawn once per resize into an offscreen canvas; a
 *     frame only redraws a few hundred facility dots and the lens. It stops drawing when
 *     the tab is hidden, and the pixel ratio is capped so a 4K screen is not punished.
 *   - Under `prefers-reduced-motion` nothing glides or pulses: the lens jumps to where
 *     the scroll puts it, and the map is redrawn only when that changes.
 *
 * ## What the dots are, honestly
 *
 * They are illustrative, not data. Clusters sit at real cities, weighted roughly by size,
 * because that is where care is. They are not Loopital facilities and the page never
 * says they are: facilities are on the Loopital network in Nigeria today. The copy over
 * the map describes it as the idea in motion.
 */

import { useEffect, useRef } from "react";

/* ----------------------------------- the land ----------------------------------- */

/** Coastline as [lng, lat], traced clockwise from Tangier. Madagascar separately. */
const AFRICA: [number, number][] = [
  [-5.8, 35.8], [10.2, 37], [11, 33.5], [15, 32.3], [20, 32], [25, 31.6], [30, 31.2], [32.3, 31.3], [32.6, 29.9],
  [34, 27.2], [35.6, 23.9], [37.2, 21], [38.6, 18], [39.6, 15.5], [42.5, 13], [43.3, 11.6], [51.2, 11.8], [51, 10.4],
  [49, 6.5], [46.5, 2.5], [43.5, -0.5], [41, -2.3], [39.6, -4.9], [39.2, -8], [40.4, -11], [40.6, -15], [36.8, -17.9],
  [34.8, -19.8], [35.5, -23.2], [32.8, -26], [32.3, -28.9], [30, -31.5], [27, -33.8], [22, -34.1], [20, -34.8], [18.4, -34],
  [17.9, -31], [16.5, -28.6], [15.2, -27], [14.5, -22.9], [12, -18], [11.8, -15.5], [13.4, -12], [12.2, -6], [9.4, -1.5],
  [9.5, 2.2], [9.7, 4], [8.5, 4.5], [6, 4.3], [3.4, 6.4], [1.2, 6.1], [-2, 4.8], [-4, 5.2], [-7.5, 4.4], [-9.5, 5.5],
  [-11.5, 6.9], [-13.2, 8.5], [-15, 10.8], [-16.7, 12.3], [-17.5, 14.7], [-16.5, 16.2], [-16.1, 19.6], [-17, 21],
  [-14.5, 24], [-13, 27.7], [-9.8, 29.8], [-9.6, 32.5], [-6.8, 34],
];
const MADAGASCAR: [number, number][] = [
  [49.3, -12], [50.5, -15.5], [49.5, -17], [47.1, -25], [45, -25.5], [43.3, -22], [44.4, -16.5], [47, -14],
];
const LNG_MIN = -18;
const LNG_MAX = 52;
const LAT_MAX = 37.5;
const LAT_MIN = -35;

/** Cities where care clusters: [lat, lng, weight]. Weight is a rough relative size. */
const CITIES: [number, number, number][] = [
  [6.52, 3.38, 10], [9.06, 7.49, 5], [12.0, 8.52, 5], [7.38, 3.94, 5], [4.82, 7.03, 5], [6.45, 7.5, 3], [6.34, 5.62, 3],
  [10.52, 7.44, 3], [9.9, 8.86, 2], [11.85, 13.16, 2], [13.06, 5.24, 2], [8.5, 4.55, 2], [4.95, 8.32, 2],
  [5.6, -0.19, 4], [6.69, -1.62, 2], [5.36, -4.0, 4], [14.72, -17.3, 3], [12.64, -8.0, 2], [12.37, -1.52, 2], [13.51, 2.11, 2],
  [9.64, -13.4, 2], [8.48, -13.0, 1], [6.3, -10.6, 1], [6.13, 1.22, 2], [6.37, 2.39, 2], [4.05, 9.7, 3], [3.85, 11.5, 2],
  [12.13, 15.05, 1], [-4.32, 15.31, 5], [-8.84, 13.4, 3], [-1.29, 36.82, 5], [-4.04, 39.5, 2], [0.35, 32.58, 3],
  [-1.94, 30.06, 2], [-6.79, 39.1, 4], [9.03, 38.74, 4], [15.5, 32.56, 3], [30.04, 31.24, 6], [31.0, 29.95, 3],
  [33.4, -7.4, 4], [33.9, -6.7, 2], [36.6, 3.06, 3], [36.6, 10.18, 2], [32.7, 13.19, 2], [-26.2, 28.05, 5],
  [-33.8, 18.6, 3], [-29.86, 30.9, 2], [-15.39, 28.32, 2], [-17.83, 31.05, 2], [-25.97, 32.4, 2], [-18.88, 47.51, 2],
  [2.05, 45.2, 1], [-11.66, 27.48, 1],
];

/** Where the lens travels as the page scrolls, as [lat, lng]. Starts and ends in Lagos. */
const TOUR: [number, number][] = [
  [6.52, 3.38], [9.06, 7.49], [5.6, -0.19], [14.72, -17.3], [33.4, -7.4], [30.04, 31.24], [9.03, 38.74],
  [-1.29, 36.82], [-4.32, 15.31], [-26.2, 28.05], [-8.84, 13.4], [4.82, 7.03], [6.52, 3.38],
];

/** A small seeded generator, so every visitor sees the same map. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function inside(lng: number, lat: number, poly: [number, number][]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]!;
    const [xj, yj] = poly[j]!;
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}
const onLand = (lng: number, lat: number) => inside(lng, lat, AFRICA) || inside(lng, lat, MADAGASCAR);

/** The facilities, in lng/lat. Generated once, deterministically. */
const FACILITIES: [number, number][] = (() => {
  const rand = seeded(20261205);
  const gauss = () => {
    const u = 1 - rand();
    const v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const out: [number, number][] = [];
  for (const [lat, lng, w] of CITIES) {
    const n = Math.round(w * 5);
    const spread = 0.4 + w * 0.07;
    for (let i = 0; i < n; i++) {
      const x = lng + gauss() * spread;
      const y = lat + gauss() * spread * 0.85;
      if (onLand(x, y)) out.push([x, y]);
    }
  }
  return out;
})();

/** Catmull-Rom along the tour, t in [0, 1], returning [lat, lng]. */
function tourAt(t: number): [number, number] {
  const n = TOUR.length - 1;
  const f = Math.min(n - 1e-6, Math.max(0, t * n));
  const i = Math.floor(f);
  const u = f - i;
  const p0 = TOUR[Math.max(0, i - 1)]!;
  const p1 = TOUR[i]!;
  const p2 = TOUR[i + 1]!;
  const p3 = TOUR[Math.min(n, i + 2)]!;
  const c = (a: number, b: number, cc: number, d: number) =>
    0.5 * (2 * b + (-a + cc) * u + (2 * a - 5 * b + 4 * cc - d) * u * u + (-a + 3 * b - 3 * cc + d) * u * u * u);
  return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])];
}

/* ---------------------------------- component ---------------------------------- */

/**
 * `variant="page"` (the default) is the fixed backdrop of the public site.
 * `variant="panel"` fills its parent box instead (the sign-in screen): the map is centred
 * and fitted to the box, nothing is held back for a reading column, the lens follows the
 * mouse within the box, and when the mouse is elsewhere it tours the continent on a
 * slow clock, since there is no page to scroll.
 */
export function NetworkBackdrop({ variant = "page" }: { variant?: "page" | "panel" } = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const panel = variant === "panel";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    // ── Layout: where the continent sits on screen. ─────────────────────────────
    let W = 0;
    let H = 0;
    let dpr = 1;
    let scale = 1; // px per degree
    let ox = 0; // screen x of LNG_MIN
    let oy = 0; // screen y of LAT_MAX
    let radius = 110;
    let isWide = true;

    /**
     * How much a lit thing at screen x is allowed to light up, 0..1.
     *
     * The reading column is the left of the screen on a desk, so anything lit there is
     * held down to a quarter; on a phone the text runs the full width, so the whole map
     * stays a texture. This is the rule that keeps the map from ever sitting bright
     * behind a sentence, which the first render of it did.
     */
    const guard = (x: number) => {
      if (panel) return 1;
      if (!isWide) return 0.32;
      const t = (x - W * 0.42) / (W * 0.12);
      return Math.min(1, Math.max(0.25, t));
    };
    const land = document.createElement("canvas");
    let facilityXY: Float32Array = new Float32Array(0);

    const toX = (lng: number) => ox + (lng - LNG_MIN) * scale;
    const toY = (lat: number) => oy + (LAT_MAX - lat) * scale;

    function layout() {
      const box = panel ? canvas!.parentElement!.getBoundingClientRect() : null;
      W = box ? Math.max(1, box.width) : window.innerWidth;
      H = box ? Math.max(1, box.height) : window.innerHeight;
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      canvas!.style.width = `${W}px`;
      canvas!.style.height = `${H}px`;

      const wide = panel || W >= 1024;
      // Tall enough to feel like a map you are looking through, not an illustration.
      // In a panel, fitted to the box with a margin either way.
      const mapH = panel
        ? Math.min(H * 0.86, (W * 0.9 * (LAT_MAX - LAT_MIN)) / (LNG_MAX - LNG_MIN))
        : H * (wide ? 0.98 : 0.86);
      scale = mapH / (LAT_MAX - LAT_MIN);
      const mapW = (LNG_MAX - LNG_MIN) * scale;
      // On a desk, to the right of the reading column; on a phone, centred.
      const cx = panel ? W * 0.5 : W * (wide ? 0.71 : 0.56);
      ox = cx - mapW / 2;
      oy = H * 0.5 - mapH / 2;
      radius = panel ? Math.max(60, Math.min(112, mapH * 0.16)) : wide ? 112 : 70;
      isWide = wide;

      // The land, once: a grid of dots wherever the grid point is on land.
      land.width = canvas!.width;
      land.height = canvas!.height;
      const l = land.getContext("2d")!;
      l.setTransform(dpr, 0, 0, dpr, 0, 0);
      l.clearRect(0, 0, W, H);
      // Drawn at the strength the land has when a section brings the map forward, and
      // shown at a little over half of that the rest of the time (see draw()).
      l.fillStyle = panel ? "rgba(10, 10, 11, 0.3)" : wide ? "rgba(10, 10, 11, 0.24)" : "rgba(10, 10, 11, 0.15)";
      const step = wide ? 11 : 9;
      for (let y = oy; y < oy + mapH; y += step) {
        for (let x = ox; x < ox + mapW; x += step) {
          const lng = LNG_MIN + (x - ox) / scale;
          const lat = LAT_MAX - (y - oy) / scale;
          if (onLand(lng, lat)) {
            l.beginPath();
            l.arc(x, y, wide ? 1.3 : 1.1, 0, Math.PI * 2);
            l.fill();
          }
        }
      }

      facilityXY = new Float32Array(FACILITIES.length * 2);
      FACILITIES.forEach(([lng, lat], i) => {
        facilityXY[i * 2] = toX(lng);
        facilityXY[i * 2 + 1] = toY(lat);
      });
    }

    // ── Where the lens wants to be, and where it is. ────────────────────────────
    let target = { x: 0, y: 0 };
    let lens = { x: 0, y: 0 };
    let lastPointer = -Infinity;
    let pointer = { x: 0, y: 0 };
    let focus: [number, number] | null = null; // [lat, lng] from a data-map-focus section
    let boost = 0; // 0..1, how far forward the map is brought
    let boostTarget = 0;

    const started = performance.now();
    function scrollTarget() {
      if (panel) {
        // One lap of the continent every 70 seconds; under reduced motion, Lagos.
        const p = still ? 0 : ((performance.now() - started) / 70000) % 1;
        const [lat, lng] = tourAt(p);
        return { x: toX(lng), y: toY(lat) };
      }
      const max = document.documentElement.scrollHeight - H;
      const p = max > 0 ? window.scrollY / max : 0;
      const [lat, lng] = focus ?? tourAt(p);
      return { x: toX(lng), y: toY(lat) };
    }

    function pickTarget(now: number) {
      // A focused section wins; then a recently moved mouse; then the scroll tour.
      if (focus) return scrollTarget();
      if (fine && now - lastPointer < 2200) return pointer;
      return scrollTarget();
    }

    // ── Drawing. ────────────────────────────────────────────────────────────────
    function draw(now: number) {
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      const alpha = 1 + boost * 1.4;
      const g = guard(lens.x);
      ctx!.globalAlpha = panel ? 1 : 0.64 + boost * 0.36;
      ctx!.drawImage(land, 0, 0);
      ctx!.globalAlpha = 1;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // The lens: a soft field and a hairline circle, like "within 15 km".
      const glow = ctx!.createRadialGradient(lens.x, lens.y, 0, lens.x, lens.y, radius * 1.3);
      glow.addColorStop(0, `rgba(14, 159, 110, ${0.07 * alpha * g})`);
      glow.addColorStop(1, "rgba(14, 159, 110, 0)");
      ctx!.fillStyle = glow;
      ctx!.beginPath();
      ctx!.arc(lens.x, lens.y, radius * 1.3, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.strokeStyle = `rgba(14, 159, 110, ${0.16 * alpha * g})`;
      ctx!.lineWidth = 1;
      ctx!.setLineDash([3, 5]);
      ctx!.beginPath();
      ctx!.arc(lens.x, lens.y, radius, 0, Math.PI * 2);
      ctx!.stroke();
      ctx!.setLineDash([]);

      // Facilities. Everything outside the lens is a quiet dot; inside it lights up,
      // brighter and larger toward the centre.
      let nearest = -1;
      let nearestD = Infinity;
      const r2 = radius * radius;
      for (let i = 0; i < facilityXY.length; i += 2) {
        const x = facilityXY[i]!;
        const y = facilityXY[i + 1]!;
        if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
        const dx = x - lens.x;
        const dy = y - lens.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2) {
          const k = 1 - Math.sqrt(d2) / radius; // 0 at the edge, 1 at the centre
          ctx!.fillStyle = `rgba(14, 159, 110, ${Math.min(1, (0.3 + k * 0.55) * (0.8 + boost * 0.3) * guard(x))})`;
          ctx!.beginPath();
          ctx!.arc(x, y, 1.7 + k * 1.4, 0, Math.PI * 2);
          ctx!.fill();
          if (d2 < nearestD) {
            nearestD = d2;
            nearest = i;
          }
        } else {
          ctx!.fillStyle = `rgba(14, 159, 110, ${(isWide ? 0.24 : 0.15) * alpha})`;
          ctx!.beginPath();
          ctx!.arc(x, y, 1.4, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // The nearest facility gets the pin, with a ring that breathes.
      if (nearest >= 0 && guard(facilityXY[nearest]!) > 0.6) {
        const x = facilityXY[nearest]!;
        const y = facilityXY[nearest + 1]!;
        if (!still) {
          const t = (now % 1800) / 1800;
          ctx!.strokeStyle = `rgba(14, 159, 110, ${0.45 * (1 - t)})`;
          ctx!.lineWidth = 1.5;
          ctx!.beginPath();
          ctx!.arc(x, y, 5 + t * 16, 0, Math.PI * 2);
          ctx!.stroke();
        }
        ctx!.fillStyle = "#ffffff";
        ctx!.beginPath();
        ctx!.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = "#0e9f6e";
        ctx!.beginPath();
        ctx!.arc(x, y, 3.6, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    // ── The loop. ───────────────────────────────────────────────────────────────
    let frame = 0;
    function tick(now: number) {
      frame = 0;
      target = pickTarget(now);
      // Glide toward the target; under reduced motion, arrive at once.
      const ease = still ? 1 : 0.075;
      lens.x += (target.x - lens.x) * ease;
      lens.y += (target.y - lens.y) * ease;
      boost += (boostTarget - boost) * (still ? 1 : 0.06);
      draw(now);
      // Keep going while something is moving or breathing; a still page with reduced
      // motion stops here and waits for the next scroll.
      if (!still && !document.hidden) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function onPointer(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      if (panel) {
        const r = canvas!.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        // Outside the panel the mouse is filling in a form; let the tour carry on.
        if (x < 0 || y < 0 || x > r.width || y > r.height) return;
        pointer = { x, y };
      } else {
        pointer = { x: e.clientX, y: e.clientY };
      }
      lastPointer = performance.now();
      schedule();
    }
    function onResize() {
      layout();
      lens = scrollTarget();
      schedule();
    }
    function onVisibility() {
      if (!document.hidden) schedule();
    }

    // Sections that pull the lens to a place and bring the map forward.
    const sections = panel ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-map-focus]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const [lat, lng] = (e.target as HTMLElement).dataset.mapFocus!.split(",").map(Number) as [number, number];
          if (e.isIntersecting) {
            focus = [lat, lng];
            boostTarget = 1;
          } else if (focus && focus[0] === lat && focus[1] === lng) {
            focus = null;
            boostTarget = 0;
          }
        }
        schedule();
      },
      { threshold: 0.45 },
    );
    sections.forEach((s) => io.observe(s));

    layout();
    lens = scrollTarget();
    target = lens;
    schedule();

    const ro = panel && canvas.parentElement ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(canvas.parentElement!);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      ro?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={panel ? "pointer-events-none absolute inset-0" : "os-backdrop"}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
