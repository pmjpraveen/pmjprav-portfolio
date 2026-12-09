const card = (k, hd, sub) => `<span class="k">${k}</span><span class="hd">${hd}</span><span class="sub">${sub}</span>`;
const ARROW = `<svg width="48" height="20" viewBox="0 0 48 20" style="align-self:center;justify-self:center"><path d="M4 10 H40 M33 3 L41 10 L33 17" fill="none" stroke="#1e1e1e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const SPECS = {};

/* ---------- options ---------- */
SPECS["illus-options"] = {
  eyebrow: "The challenge", tag: "o",
  title: "Founders had one real lever, and it was expensive",
  html: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px">
   ${[["The default", "o", "Equity", "Founders give away ownership, and every raise takes months of their time away from the business."],
      ["The usual alternative", "p", "Bank debt", "Mostly unavailable. Banks’ models were built for collateral, not recurring contracts."],
      ["The gap", "g", "Fast, founder-friendly capital", "Almost nothing was built for how asset-light, subscription businesses earn revenue."]]
      .map(([k, c, h, s]) => `<div class="box ${c} stack" style="min-height:260px;justify-content:flex-start;padding:26px">${card(k, h, s)}</div>`).join("")}</div>`,
  after: `<p class="note" style="margin:40px 0 0;font-size:19px">Single-digit founder ownership had become a normal measure of success.</p>`,
};

/* ---------- decisions ---------- */
SPECS["illus-decisions"] = {
  eyebrow: "Research · an early brainstorm", tag: "l",
  title: "Two problems surfaced straight away, and set two decisions",
  html: `<div style="display:grid;grid-template-columns:1fr 64px 1fr;row-gap:22px;align-items:center">
   <div class="box o stack" style="align-items:flex-start;text-align:left;min-height:150px"><span class="k">Problem</span>Underwriting would face real complexity working through founder-submitted documents.</div>
   ${ARROW}
   <div class="box g stack" style="align-items:flex-start;text-align:left;min-height:150px"><span class="k">Decision</span>Automate the steps that add time without adding judgement.</div>
   <div class="box p stack" style="align-items:flex-start;text-align:left;min-height:150px"><span class="k">Problem</span>Onboarding to funded capital was already running past seven days end to end.</div>
   ${ARROW}
   <div class="box g stack" style="align-items:flex-start;text-align:left;min-height:150px"><span class="k">Decision</span>Don’t make founders wait. Release a smaller amount of capital immediately.</div>
  </div>`,
};

/* ---------- flow before ---------- */
SPECS["illus-flow-before"] = {
  eyebrow: "User flow · The first shape", tag: "p",
  title: "Every step in a line, and the founder waiting at the end",
  flow: {
    cols: [180, 230, 250, 170, 200], gapX: 48, rowH: 130,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Founder needs capital" },
      { id: "a", c: 1, r: 0, t: "Onboard and submit documents" },
      { id: "b", c: 2, r: 0, k: "p", t: "Underwriting reviews the documents" },
      { id: "c", c: 3, r: 0, t: "Terms" },
      { id: "d", c: 4, r: 0, shape: "end", t: "Capital" },
    ],
    edges: [{ f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" }, { f: "c.r", t: "d.l" }],
    unders: [{ f: "a", t: "d", k: "p", text: "<strong>More than seven days</strong> · end to end, with nothing for the founder until the end" }],
  },
};

/* ---------- flow after ---------- */
SPECS["illus-flow-after"] = {
  eyebrow: "User flow · After", tag: "g",
  title: "Capital arrives while underwriting does its work",
  flow: {
    cols: [190, 290, 290, 340], gapX: 48, rowH: 130, gapY: 74,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Founder needs capital" },
      { id: "a", c: 1, r: 0, k: "g", t: "Minimal company details, up front" },
      { id: "b", c: 2, r: 0, k: "g", t: "Connect invoicing, contracts and bank accounts" },
      { id: "c", c: 3, r: 0, k: "g", t: "Upfront capital, unlocked straight away" },
      { id: "d", c: 3, r: 1, k: "y", t: "Signatory and KYC checks" },
      { id: "e", c: 2, r: 1, k: "g", t: "Approved terms, in one clear reveal" },
      { id: "f", c: 1, r: 1, shape: "end", t: "Capital, in as little as two days" },
    ],
    edges: [
      { f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" },
      { f: "c.b", t: "d.t", label: "while underwriting verifies", w: 190, dx: 105 },
      { f: "d.l", t: "e.r" }, { f: "e.l", t: "f.r" },
    ],
  },
  legend: [{ k: "g", t: "New steps" }],
  after: `<p class="note" style="margin:22px 0 0;font-size:19px">Upfront capital is capped at ₹5L until full company verification clears.</p>`,
};

/* ---------- speed ---------- */
SPECS["illus-speed"] = {
  eyebrow: "Outcome", tag: "g",
  title: "From weeks at a bank to a same-day application",
  html: `<div style="display:grid;gap:34px">
   <div><div class="hd" style="font-size:24px;margin-bottom:14px">A bank</div>
     <div class="box dash left" style="min-height:76px;font-size:21px">Weeks to underwrite a company like this</div></div>
   <div><div class="hd" style="font-size:24px;margin-bottom:14px">Spark</div>
     <div class="box g left" style="min-height:76px;width:420px;font-size:21px">Same-day application</div></div>
   <div><div class="hd" style="font-size:24px;margin-bottom:14px">Spark, capital released</div>
     <div class="box b left" style="min-height:76px;width:650px;font-size:21px">As little as two days</div></div></div>`,
  after: `<p class="note" style="margin:40px 0 0">Bar lengths are illustrative, not to scale. A bank’s timeline varies.</p>`,
};

/* ---------- wizard ---------- */
SPECS["illus-wizard"] = {
  eyebrow: "Validating the design", tag: "b",
  title: "Horizontal felt organised. Vertical actually worked.",
  html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px">
   <div class="box o stack" style="padding:30px;align-items:flex-start;text-align:left;min-height:330px;justify-content:flex-start">
     <span class="k">Horizontal steps</span>
     <div style="display:flex;gap:10px;margin:6px 0 26px">${["Step 1", "Step 2", "Step 3", "Step 4"].map((t, i) => `<span class="tag sm ${["b", "p", "y", "g"][i]}">${t}</span>`).join("")}</div>
     <span class="sub" style="font-size:22px;color:var(--ink)">The conventional default going in, with a more polished first impression.</span></div>
   <div class="box g stack" style="padding:30px;align-items:flex-start;text-align:left;min-height:330px;justify-content:flex-start">
     <span class="k">Vertical steps · chosen</span>
     <div style="display:grid;gap:10px;margin:6px 0 26px;justify-items:start">${["Step 1", "Step 2", "Step 3", "Step 4"].map((t, i) => `<span class="tag sm ${i === 0 ? "p" : "y"}">${t}</span>`).join("")}</div>
     <span class="sub" style="font-size:22px;color:var(--ink)">Less friction and fewer backtracks, and participants preferred it. Founders could see what was still ahead.</span></div>
  </div>`,
};

/* ---------- persona ---------- */
SPECS["illus-persona"] = {
  eyebrow: "Persona · illustrative", tag: "l",
  title: "Meera wants to grow without selling more of her company",
  html: `<div style="display:grid;grid-template-columns:340px 1fr;gap:24px">
   <div class="box l stack" style="padding:30px;min-height:470px;justify-content:flex-start">
     <div style="width:96px;height:96px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;font:700 52px/1 Kalam,cursive;margin-bottom:22px">M</div>
     <span class="hd" style="font-size:34px;font-weight:500;letter-spacing:-.02em">Meera Nair</span>
     <span class="sub" style="font-size:20px;margin:6px 0 26px;color:var(--ink)">Founder of a B2B subscription software company</span>
     <span class="k">Her business</span>
     <span class="sub" style="font-size:19px;color:var(--ink)">Recurring contracts, a billing tool like Zoho, QuickBooks or Razorpay, and 24 months of history.</span></div>
   <div style="display:grid;gap:24px">
     <div class="box g stack" style="padding:24px 28px"><span class="k">She wants</span><span style="font-size:23px">To fund growth without handing over more ownership.</span></div>
     <div class="box o stack" style="padding:24px 28px"><span class="k">She’s frustrated by</span><span style="font-size:23px">Equity raises that take months of her time, and banks that can’t read recurring revenue.</span></div>
     <div class="box b stack" style="padding:24px 28px"><span class="k">She needs from Spark</span><span style="font-size:23px">Cash within days, minimal paperwork, and terms she can read at a glance.</span></div></div>
  </div>`,
  after: `<p class="note" style="margin:34px 0 0;font-size:19px">Meera is a composite of the founders and the market we looked at, not a real person.</p>`,
};
