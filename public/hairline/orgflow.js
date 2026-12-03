/**
 * Orgflow: an organization as a stepped pyramid of people. One owner on the narrow top tier, two admins on
 * the middle one, four members on the wide base, each a person: a torso narrowing to the shoulders and a
 * round head. The figure's number is time through a working
 * day, 0 to 1: first a member's meeting minutes fly to their project (the other member and their admin), then
 * every member's day summary rises to their admin, and the admins' to the owner. Dashed routes show each
 * trip while it flies. The pointer names the tier under it. On the site, the page's scroll drives the number.
 *
 * The pattern: a continuous number on a spring (rule 08), trips staggered by distance up the hierarchy
 * (rule 02), and a hit test on each tier's own resting top (rule 01).
 */
const { Cam, circ, clamp, fit, hull, lerp, open, poly, prism, proj, facing, rings, ringAt, rrect, run, unproj, spring, stepS, disposer, mk, solid, put, pointer, reflect, register } = HL;

// Tiers, bottom up: [x0, y0, x1, y1, z0, z1]. People stand on them.
const TIERS = [[0, 0, 120, 120, 0, 18], [24, 24, 96, 96, 18, 38], [44, 44, 76, 76, 38, 58]];
const NAMES = ["employees", "managers", "ceo"];
const PEOPLE = { O: [60, 60, 2], A1: [86, 62, 1], A2: [62, 86, 1], Ma: [108, 40, 0], Mb: [108, 84, 0], Mc: [84, 108, 0], Md: [40, 108, 0] };
const BODY = 8.5, HR = 4.1, HEAD = BODY + 0.6 + 2 * HR;  // torso height, head radius, a person's height: a sheet lands on top
// Trips: [from, to, start]. Minutes first, then days, member to admin to owner.
const TRIPS = [
  ["Mb", "Mc", 0.12], ["Mb", "A1", 0.17],
  ["Ma", "A1", 0.44], ["Mb", "A1", 0.47], ["Mc", "A2", 0.5], ["Md", "A2", 0.53],
  ["A1", "O", 0.68], ["A2", "O", 0.72],
];
const DUR = 0.16, ARC = 26;                             // a trip's share of the day, and how high it arcs
const PHASES = [[0.1, "minutes · 2"], [0.42, "days · 4"], [0.66, "ceo · 6"]];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 2.1);
  fit(C, [[0, 0, 0], [120, 0, 0], [0, 120, 0], [120, 120, 0], [60, 60, 58 + HEAD + ARC + 4], [20, 20, 40]], 200, 154);
  const P = proj(C), front = facing(C);
  const at = (k) => { const [x, y, t] = PEOPLE[k]; return [x, y, TIERS[t][5]]; };
  const shift = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));

  const g = mk("g", {}, svg);
  const [base] = rings(...TIERS[0].slice(0, 4), 10, 2);
  reflect(svg, g, P, front, base, 0, 14);
  const tiers = TIERS.map(([x0, y0, x1, y1, z0, z1]) => {
    const [ring, inner] = rings(x0, y0, x1, y1, 9, 1.8), s = solid(g);
    put(s, prism(P, front, ring, inner, z0, z1));
    return s;
  });

  // Dashed routes sit behind the people and the sheets (rule 06); drawn only while their trip flies.
  const guides = TRIPS.map(() => mk("path", { class: "nf dash" }, g));

  // People, back to front by x + y. A torso: the hull of a wide hip ring and a narrower shoulder ring, with the
  // shoulder crease (rule 09, a solid whose top is smaller than its foot). A head: a sphere, whose outline from
  // any angle is a circle, its radius on screen measured along the screen's own horizontal, x - y.
  const k = Math.SQRT1_2;
  Object.entries(PEOPLE).sort((a, b) => a[1][0] + a[1][1] - (b[1][0] + b[1][1])).forEach(([key]) => {
    const [x, y, z] = at(key), foot = shift(circ(6.2, 16), x, y), top = shift(circ(5.4, 16), x, y), inner = shift(circ(4.2, 16), x, y);
    put(solid(g), { sil: poly(hull(ringAt(P, foot, z).concat(ringAt(P, top, z + BODY)))), crease: open(ringAt(P, run(inner, front), z + BODY)) });
    const c = P(x, y, z + BODY + 0.6 + HR), e = P(x + HR * k, y - HR * k, z + BODY + 0.6 + HR);
    mk("ellipse", { cx: String(c[0]), cy: String(c[1]), rx: String(Math.hypot(e[0] - c[0], e[1] - c[1])), ry: String(Math.hypot(e[0] - c[0], e[1] - c[1])), class: "sil" }, g);
  });

  // Sheets: one per trip, a page with a turned corner, flying flat.
  const page = rrect(-5, -6.5, 5, 6.5, 1.2, 3);
  const sheets = TRIPS.map(() => ({ face: mk("path", { class: "sil" }, g), fold: mk("path", { class: "nf lo" }, g) }));

  /** Where trip i's sheet is at time p: before it leaves, nowhere; in flight, on an arc; landed, on its receiver. */
  function where(i, p) {
    const [a, b, s] = TRIPS[i], t = clamp((p - s) / DUR, 0, 1);
    if (p < s) return null;
    const A = at(a), B = at(b), lift = 4 * ARC * t * (1 - t), land = TRIPS.slice(0, i).filter((x) => x[1] === b && x[2] <= p - DUR).length;
    return { x: lerp(A[0], B[0], t), y: lerp(A[1], B[1], t), z: lerp(A[2], B[2], t) + HEAD + 1.5 + lift + (t >= 1 ? land * 1.6 : 0), flying: t > 0 && t < 1 };
  }
  function arc(i) {
    const [a, b] = TRIPS[i], A = at(a), B = at(b), pts = [];
    for (let k = 0; k <= 16; k++) { const t = k / 16; pts.push(P(lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t) + HEAD + 1.5 + 4 * ARC * t * (1 - t))); }
    return open(pts);
  }

  const sp = spring(clamp(value, 0, 1));
  let shown = null, over = -1;
  function draw(p) {
    if (shown !== null && Math.abs(shown - p) < 1e-4) return; // unchanged: skip the rewrite (rule 07)
    shown = p;
    TRIPS.forEach((_, i) => {
      const w = where(i, p), sh = sheets[i];
      guides[i].setAttribute("d", w && w.flying ? arc(i) : "");
      if (!w) { sh.face.setAttribute("d", ""); sh.fold.setAttribute("d", ""); return; }
      sh.face.setAttribute("d", poly(page.map((q) => P(w.x + q.u, w.y + q.v, w.z))));
      sh.fold.setAttribute("d", open([P(w.x + 1, w.y + 6.5, w.z), P(w.x + 1, w.y + 2.5, w.z), P(w.x + 5, w.y + 2.5, w.z)]));
      sh.face.classList.toggle("hi", over < 0 && w.flying);
    });
    if (over < 0) {
      const phase = PHASES.filter(([s]) => p >= s).pop();
      read.textContent = phase ? phase[1] : "rest";
      tiers.forEach((s, t) => s.sil.classList.toggle("hi", !TRIPS.some((_, i) => where(i, p)?.flying) && t === 2));
    }
  }

  const B = register(stage, (dt) => { const moving = stepS(sp, dt); draw(sp.x); return moving; });
  bag.add(B.unregister);

  // Hit test (rule 01): the pointer onto each tier's own resting top; the highest tier that holds it wins.
  function hit([sx, sy]) {
    for (let t = 2; t >= 0; t--) {
      const [x0, y0, x1, y1, , z1] = TIERS[t], [x, y] = unproj(C, sx, sy, z1);
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return t;
    }
    return -1;
  }
  function choose(t) {
    if (t === over) return;
    over = t;
    tiers.forEach((s, k) => s.sil.classList.toggle("hi", k === t));
    sheets.forEach((s) => s.face.classList.remove("hi"));
    if (t >= 0) read.textContent = NAMES[t] + " · " + [4, 2, 1][t];
    shown = null; draw(sp.x); B.wake();
  }
  bag.add(pointer(stage, { move: (p) => choose(hit(p)), leave: () => choose(-1) }));
  bag.add(() => svg.replaceChildren());
  draw(sp.x);

  return { set: (v) => { sp.t = clamp(v, 0, 1); B.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "orgflow",
  means: "An organization as a pyramid of people: minutes fly to the project, then day summaries rise level by level to the owner.",
  rules: [1, 2, 6, 8],
  range: [0, 0.5, 1],
  tour: [[200, 200], [200, 150], [200, 110], null],
  mount,
});
