const SPARK = '<svg class="sp" viewBox="0 0 48 48" fill="none" stroke="#33d69f" stroke-width="4.5" stroke-linecap="round"><path d="M10 20 C 8.5 15, 7.5 11.5, 6 8"/><path d="M19 22 C 23 18.5, 27 15.5, 31 13"/><path d="M22 33 C 27 32, 31.5 31.5, 36 31.5"/></svg>';

function el(html) { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }

function build(spec) {
  const wrap = document.querySelector(".wrap");
  let h = "";
  if (spec.eyebrow) h += `<span class="tag ${spec.tag || "y"}">${spec.eyebrow}</span>`;
  h += `<h1>${spec.title}${spec.spark === false ? "" : SPARK}</h1>`;
  wrap.innerHTML = h;
  if (spec.html) wrap.insertAdjacentHTML("beforeend", spec.html);
  if (spec.flow) buildFlow(wrap, spec.flow);
  if (spec.legend) {
    wrap.insertAdjacentHTML("beforeend", `<div class="legend">${spec.legend.map((l) => `<span><i class="${l.k}"${l.k === "dash" ? ' style="border:1.6px dashed #888"' : ""}></i>${l.t}</span>`).join("")}</div>`);
  }
  if (spec.after) wrap.insertAdjacentHTML("beforeend", spec.after);
}

function buildFlow(wrap, f) {
  const box = el(`<div class="flow"><div class="nodes"></div></div>`);
  wrap.appendChild(box);
  const grid = box.querySelector(".nodes");
  const cols = Array.isArray(f.cols) ? f.cols : Array(f.cols).fill(f.colW);
  grid.style.gridTemplateColumns = cols.map((c) => (typeof c === "number" ? c + "px" : c)).join(" ");
  grid.style.columnGap = (f.gapX ?? 56) + "px";
  grid.style.rowGap = (f.gapY ?? 44) + "px";
  if (f.rowH) grid.style.gridAutoRows = "minmax(" + f.rowH + "px,auto)";
  const byId = {};
  for (const n of f.nodes) {
    const kind = n.k || "";
    const cls = ["node", "box", n.shape === "dec" ? "dec" : "", n.shape === "pill" ? "pill" : "", n.shape === "end" ? "end" : "", n.shape === "dash" ? "dash" : "", kind, n.cls || ""].join(" ");
    const d = el(`<div class="${cls}" id="n_${n.id}"></div>`);
    d.style.gridColumn = `${n.c + 1} / span ${n.cs || 1}`;
    d.style.gridRow = `${n.r + 1} / span ${n.rs || 1}`;
    if (n.h) d.style.minHeight = n.h + "px";
    if (n.align) d.style.alignSelf = n.align;
    if (n.shape === "dec") {
      d.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="50,1.5 98.5,50 50,98.5 1.5,50" fill="#fcfcfb" stroke="#1e1e1e" stroke-width="1.8" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><span>${n.t}</span>`;
    } else d.innerHTML = n.t;
    if (n.style) d.setAttribute("style", d.getAttribute("style") + ";" + n.style);
    grid.appendChild(d);
    byId[n.id] = d;
  }
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "edges");
  svg.innerHTML = `<defs><marker id="a" viewBox="0 0 14 14" refX="11" refY="7" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M2.5 2.5 L11 7 L2.5 11.5" fill="none" stroke="#1e1e1e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>`;
  box.appendChild(svg);

  const root = box.getBoundingClientRect();
  const rect = (id) => { const r = byId[id].getBoundingClientRect(); return { l: r.left - root.left, r: r.right - root.left, t: r.top - root.top, b: r.bottom - root.top, cx: (r.left + r.right) / 2 - root.left, cy: (r.top + r.bottom) / 2 - root.top }; };
  const ref = (s) => { const m = /^(\w+)\.(l|r|t|b|cx|cy)([+-]\d+)?$/.exec(s); const r = rect(m[1]); return r[m[2]] + (m[3] ? +m[3] : 0); };
  const anchor = (s) => { const [id, side] = s.split("."); const r = rect(id); return side === "l" ? [r.l, r.cy] : side === "r" ? [r.r, r.cy] : side === "t" ? [r.cx, r.t] : [r.cx, r.b]; };

  for (const e of f.edges || []) {
    const s = anchor(e.f), t = anchor(e.t);
    const fs = e.f.split(".")[1], ts = e.t.split(".")[1];
    const fh = fs === "l" || fs === "r", th = ts === "l" || ts === "r";
    let pts = [s];
    if (e.route) {
      let cur = s;
      for (const w of e.route) { const x = w[0] == null ? cur[0] : ref(w[0]); const y = w[1] == null ? cur[1] : ref(w[1]); cur = [x, y]; pts.push(cur); }
    } else if (fh && th) {
      if (Math.abs(s[1] - t[1]) > 2) { const m = e.mid != null ? e.mid : (s[0] + t[0]) / 2; pts.push([m, s[1]], [m, t[1]]); }
    } else if (!fh && !th) {
      if (Math.abs(s[0] - t[0]) > 2) { const m = e.mid != null ? e.mid : (s[1] + t[1]) / 2; pts.push([s[0], m], [t[0], m]); }
    } else if (fh && !th) pts.push([t[0], s[1]]);
    else pts.push([s[0], t[1]]);
    pts.push(t);
    // rounded polyline
    const R = 12; let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i], q = pts[i - 1], n = pts[i + 1];
      if (!n) { d += ` L${p[0]} ${p[1]}`; break; }
      const v1 = [p[0] - q[0], p[1] - q[1]], v2 = [n[0] - p[0], n[1] - p[1]];
      const l1 = Math.hypot(...v1), l2 = Math.hypot(...v2), r = Math.min(R, l1 / 2, l2 / 2);
      if (!l1 || !l2) continue;
      const a = [p[0] - (v1[0] / l1) * r, p[1] - (v1[1] / l1) * r], b = [p[0] + (v2[0] / l2) * r, p[1] + (v2[1] / l2) * r];
      d += ` L${a[0]} ${a[1]} Q${p[0]} ${p[1]} ${b[0]} ${b[1]}`;
    }
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#1e1e1e");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    if (e.dash) path.setAttribute("stroke-dasharray", "2 7");
    if (!e.noHead) path.setAttribute("marker-end", "url(#a)");
    if (e.both) path.setAttribute("marker-start", "url(#a)");
    svg.appendChild(path);
    if (e.label) {
      const sg = e.seg || 0;
      const q = pts[sg], p = pts[sg + 1] || t;
      const lp = e.lp ?? 0.5;
      const lab = el(`<span class="elabel">${e.label}</span>`);
      if (e.w) { lab.style.whiteSpace = "normal"; lab.style.width = e.w + "px"; lab.style.textAlign = "center"; lab.style.lineHeight = "1.15"; }
      lab.style.left = q[0] + (p[0] - q[0]) * lp + (e.dx || 0) + "px";
      lab.style.top = q[1] + (p[1] - q[1]) * lp + (e.dy || 0) + "px";
      box.appendChild(lab);
    }
  }
  for (const u of f.unders || []) {
    const a = rect(u.f), b = rect(u.t);
    const div = el(`<div class="under ${u.k || ""}">${u.text}</div>`);
    div.style.left = a.l + "px";
    div.style.width = b.r - a.l + "px";
    div.style.top = Math.max(a.b, b.b) + (u.gap ?? 22) + "px";
    box.appendChild(div);
  }
  // size svg + reserve room for unders
  const full = box.getBoundingClientRect();
  svg.setAttribute("width", full.width);
  svg.setAttribute("height", full.height);
  svg.style.width = full.width + "px";
  svg.style.height = full.height + "px";
  if (f.unders && f.unders.length) box.style.paddingBottom = (f.underSpace ?? 70) + "px";
}

async function main() {
  const n = new URLSearchParams(location.search).get("n");
  await document.fonts.load("500 20px Switzer");
  await document.fonts.load("300 20px Switzer");
  await document.fonts.load("400 20px Switzer");
  await document.fonts.load("400 20px Kalam");
  await document.fonts.ready;
  build(SPECS[n]);
  document.title = "ready";
}
main();
