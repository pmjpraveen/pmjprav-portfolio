const Dots = (total, solid, cls = "") => Array.from({ length: total }, (_, i) => `<i class="${i >= solid ? "off" : cls}"></i>`).join("");
const card = (k, hd, sub) => `<span class="k">${k}</span><span class="hd">${hd}</span><span class="sub">${sub}</span>`;
const ARROW = `<svg width="48" height="20" viewBox="0 0 48 20" style="align-self:center;justify-self:center"><path d="M4 10 H40 M33 3 L41 10 L33 17" fill="none" stroke="#1e1e1e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const SPECS = {};

/* ---------- queue ---------- */
SPECS["illus-queue"] = {
  eyebrow: "The challenge · Before", tag: "p",
  title: "One version in review held up everything behind it",
  html: `<div style="display:grid;grid-template-columns:640px 1fr;gap:72px;align-items:start">
    <div style="display:grid;gap:18px">
      <div class="box p stack" style="padding:26px">${card("In review", "Tablet build", "About 7 days per review")}</div>
      ${[["b", "TV build", "can't be submitted yet"], ["l", "New-OS build", "can't be submitted yet"], ["g", "Test build", "held behind production review"]]
        .map(([c, n, w]) => `<div style="display:grid;grid-template-columns:300px 1fr;gap:20px;align-items:center">
          <div class="box ${c} left" style="min-height:82px;font-size:23px">${n}</div>
          <div style="display:flex;align-items:center;gap:14px"><span class="tag sm y">Waiting</span><span class="note" style="font-size:19px">${w}</span></div></div>`).join("")}
    </div>
    <div style="padding-top:8px">
      <p style="font:300 33px/1.35 Switzer;letter-spacing:-.01em;margin:0">“They submit a TV build and it’s in review. In the meantime they want to send a tablet build. Currently, they are unable to.”</p>
      <p class="note" style="margin:22px 0 0;font-size:18px">Feedback summarised in the requirements, from two large streaming partners.</p>
    </div></div>`,
  after: `<p class="note" style="margin:44px 0 0;font-size:19px">One submission at a time. The marketplace ended up about two weeks behind the same apps on other mobile platforms.</p>`,
};

/* ---------- options ---------- */
SPECS["illus-options"] = {
  eyebrow: "The challenge", tag: "o",
  title: "Shipping to a second device meant choosing a compromise",
  html: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px">
   ${[["Option 1", "b", "Submit everything together", "One submission, one set of metadata, released at the pace of the slowest platform."],
      ["Option 2", "l", "Stagger submissions", "Wait for one binary to go live before starting the next, a week or more each time."],
      ["Workaround", "g", "Separate listings per device", "Each moves on its own, but in-app purchases made in one listing can’t be redeemed in the other."]]
      .map(([k, c, h, s]) => `<div class="box ${c} stack" style="min-height:260px;justify-content:flex-start;padding:26px">${card(k, h, s)}</div>`).join("")}</div>`,
  after: `<p class="note" style="margin:40px 0 0;font-size:19px">A new device was coming, with a new operating system whose packages can’t run on the other devices, and vice versa.</p>`,
};

/* ---------- findings ---------- */
SPECS["illus-findings"] = {
  eyebrow: "Research · 7 strategic partners, two weeks", tag: "l",
  title: "Five findings, and two that didn’t fit the brief",
  flow: {
    cols: 5, colW: 220, gapX: 43, rowH: 210,
    nodes: [
      { id: "1", c: 0, r: 0, k: "b stack", t: `<span class="k">1</span>Developers waited on a review to submit their other bundles.` },
      { id: "2", c: 1, r: 0, k: "l stack", t: `<span class="k">2</span>A review took about seven days.` },
      { id: "3", c: 2, r: 0, k: "g stack", t: `<span class="k">3</span>Partners fell about two weeks behind their own releases elsewhere.` },
      { id: "4", c: 3, r: 0, k: "p stack", t: `<span class="k">4</span>Test builds were blocked by production review.` },
      { id: "5", c: 4, r: 0, k: "p stack", t: `<span class="k">5</span>Staged roll-out was hard to find, and hard to operate.` },
    ],
    edges: [],
    unders: [{ f: "1", t: "3", k: "g", text: "<strong>Fit the brief</strong> · parallel upload" }, { f: "4", t: "5", k: "p", text: "<strong>Didn’t fit</strong> · about how releasing is modelled" }],
  },
};

/* ---------- flow before ---------- */
SPECS["illus-flow-before"] = {
  eyebrow: "User flow · Before", tag: "p",
  title: "A straight line, built for one live version at a time",
  flow: {
    cols: [190, 230, 230, 230, 200], gapX: 48, rowH: 120, gapY: 60,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Developer has a new build" },
      { id: "a", c: 1, r: 0, t: "Create a submission" },
      { id: "b", c: 2, r: 0, t: "Upload a binary" },
      { id: "c", c: 3, r: 0, k: "p", t: "Wait for review, about 7 days" },
      { id: "d", c: 4, r: 0, t: "Publish" },
      { id: "e", c: 4, r: 1, shape: "end", t: "Start a new submission" },
    ],
    edges: [
      { f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" }, { f: "c.r", t: "d.l" },
      { f: "d.b", t: "e.t", label: "only now can the next build start", w: 230, dx: -140 },
    ],
  },
  after: `<p class="note" style="margin:34px 0 0;font-size:19px"><strong style="color:var(--ink)">Four steps in order</strong>: upload, target, store settings, review. Metadata, status, roll-out and testing all belong to the one submission.</p>`,
};

/* ---------- lanes ---------- */
SPECS["illus-lanes"] = {
  eyebrow: "The model · After", tag: "l",
  title: "Each operating system gets a lane of its own",
  html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px">
   ${[["b", "OS A", ["Add upcoming version", "g"], "Tablet and TV builds", "TV, tablet", ["Live", "p"], "100%"],
      ["l", "New OS", ["Cancel release", "o"], "New-OS build", "New-OS TV", ["In review", "y"], "–"]]
      .map(([c, n, [act, ac], build, dev, [st, sc], ro]) => `<div class="box ${c} stack" style="padding:28px 30px;align-items:stretch;gap:0">
        <div style="display:flex;justify-content:space-between;align-items:center"><span class="hd" style="margin:0">${n}</span><span class="tag sm ${ac}">${act}</span></div>
        <div style="display:grid;grid-template-columns:1.5fr 1fr 1fr .8fr;gap:10px;margin-top:26px;padding-bottom:10px;border-bottom:1.5px solid rgba(30,30,30,.22)">
          ${["Build", "Devices", "Status", "Roll-out"].map((h) => `<span class="hand" style="font-size:15px;letter-spacing:.09em;text-transform:uppercase;opacity:.7">${h}</span>`).join("")}</div>
        <div style="display:grid;grid-template-columns:1.5fr 1fr 1fr .8fr;gap:10px;margin-top:18px;align-items:center;font-size:19px;text-align:left">
          <span>${build}</span><span>${dev}</span><span><span class="tag sm ${sc}">${st}</span></span><span>${ro}</span></div></div>`).join("")}</div>`,
  after: `<p class="note" style="margin:38px 0 0;font-size:19px">One lane live at 100% while another is in review: a normal state now, and impossible before. Staged roll-out is a column every developer reads.</p>`,
};

/* ---------- phases ---------- */
SPECS["illus-phases"] = {
  eyebrow: "Strategy", tag: "g", title: "Three phases, in dependency order",
  flow: {
    cols: 3, colW: 340, gapX: 126, rowH: 220,
    nodes: [
      { id: "a", c: 0, r: 0, h: 200, k: "b stack", t: card("Phase 1", "Unblock", "Submit binaries for each OS independently, with a simpler navigation around them.") },
      { id: "b", c: 1, r: 0, h: 200, k: "l stack", t: card("Phase 2", "Re-architect", "Guided app setup, tracks by device type, a store listing and history per track.") },
      { id: "c", c: 2, r: 0, h: 200, k: "y stack", t: card("Phase 3", "Rebuild", "A new design system and a console organised around a developer’s jobs.") },
    ],
    edges: [{ f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" }],
    unders: [{ f: "a", t: "b", k: "g", text: "<strong>Phases 1 and 2</strong> · shipped in Q2 2025, on time for the new-OS launch" }, { f: "c", t: "c", text: "<strong>Phase 3</strong> · in progress when I left" }],
  },
};

/* ---------- flow release ---------- */
SPECS["illus-flow-release"] = {
  eyebrow: "User flow · After, Phase 1", tag: "g",
  title: "Set up the app once, then release per lane",
  flow: {
    cols: [190, 290, 290, 350], gapX: 48, rowH: 118, gapY: 50,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Developer has a new build" },
      { id: "a", c: 1, r: 0, k: "b", t: "Set up the app once, in any order" },
      { id: "b", c: 2, r: 0, k: "g", t: "Open the lane for its OS" },
      { id: "c", c: 3, r: 0, k: "g", t: "Create a release: file, notes, devices per file" },
      { id: "d", c: 3, r: 1, k: "g", t: "Submit, choosing 1% to a full roll-out" },
      { id: "e", c: 2, r: 1, k: "l", t: "In review" },
      { id: "f", c: 1, r: 1, shape: "end", t: "Live, at its roll-out" },
      { id: "n", c: 3, r: 2, shape: "dash", t: "If app setup is incomplete, the release says why, and Submit waits" },
    ],
    edges: [
      { f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" },
      { f: "c.b", t: "d.t" }, { f: "d.l", t: "e.r" }, { f: "e.l", t: "f.r" },
      { f: "d.b", t: "n.t", dash: true, noHead: true },
    ],
  },
  legend: [{ k: "g", t: "New steps" }],
  after: `<p class="note" style="margin:22px 0 0;font-size:19px">Each lane runs this on its own, so a second build never waits on the first.</p>`,
};

/* ---------- flow track ---------- */
SPECS["illus-flow-track"] = {
  eyebrow: "User flow · After, Phase 2", tag: "g",
  title: "A track becomes an object that owns its listing and releases",
  flow: {
    cols: [190, 290, 290, 350], gapX: 48, rowH: 118, gapY: 56,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Developer creates a track" },
      { id: "a", c: 1, r: 0, k: "b", t: "Choose the operating system" },
      { id: "b", c: 2, r: 0, k: "b", t: "Choose device types" },
      { id: "c", c: 3, r: 0, k: "g", t: "One combined track, or a track per device type" },
      { id: "d", c: 2, r: 1, k: "g stack", t: `<span class="k">On the track</span>Set up the store listing` },
      { id: "e", c: 3, r: 1, k: "g stack", t: `<span class="k">On its own</span>Create the first release` },
      { id: "f", c: 3, r: 2, shape: "end", t: "Release history kept on the track" },
    ],
    edges: [
      { f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" },
      { f: "c.b", t: "e.t" },
      { f: "c.b", t: "d.t" },
      { f: "e.b", t: "f.t" },
    ],
  },
  legend: [{ k: "g", t: "New steps" }],
  after: `<p class="note" style="margin:22px 0 0;font-size:19px">The same split as the app itself, app setup apart from releases, now applied inside each track.</p>`,
};

/* ---------- gaps ---------- */
SPECS["illus-gaps"] = {
  eyebrow: "Phase 1 → Phase 2", tag: "g",
  title: "Four gaps left at launch became the next phase",
  html: `<div style="display:grid;grid-template-columns:1fr 64px 1fr;row-gap:30px;align-items:center">
   <div style="display:grid;gap:14px">
     <div class="box b stack" style="align-items:flex-start;text-align:left">${`<span class="k">Gap 1</span>No tracks per device type, so every device in an OS shared one pipeline`}</div>
     <div class="box l stack" style="align-items:flex-start;text-align:left"><span class="k">Gap 4</span>No release history to audit or troubleshoot</div></div>
   ${ARROW}
   <div class="box g stack" style="padding:28px 30px;align-items:flex-start;text-align:left">${card("Outcome", "Set up and manage, quickly and with confidence", "Simpler track creation and a track that owns its releases and history.")}</div>
   <div style="display:grid;gap:14px">
     <div class="box y stack" style="align-items:flex-start;text-align:left"><span class="k">Gap 2</span>No store listing per track, so assets and metadata couldn’t differ</div>
     <div class="box p stack" style="align-items:flex-start;text-align:left"><span class="k">Gap 3</span>No store listings for different regions</div></div>
   ${ARROW}
   <div class="box g stack" style="padding:28px 30px;align-items:flex-start;text-align:left">${card("Outcome", "Know what data is needed", "Field-level guidance and a section index, so a longer form stays navigable.")}</div>
  </div>`,
};

/* ---------- impact ---------- */
SPECS["illus-impact"] = {
  eyebrow: "Impact", tag: "g", title: "Review wait, in days",
  html: `<div style="display:flex;gap:120px">
   ${[[7, "~7", "Before.", "About 7 days per review, at the research baseline.", "hi"],
      [2, "~2", "After Phases 1 and 2.", "About 2 days. The drop came gradually, not overnight.", "gr"]]
      .map(([n, big, lab, tx, cls]) => `<div><div class="dots" style="grid-template-columns:repeat(7,30px);gap:14px">${Dots(7, n, cls).replace(/<i/g, '<i style="width:30px;height:30px"')}</div>
        <div class="num" style="margin-top:34px">${big}<span style="font-size:30px;margin-left:10px">days</span></div>
        <p style="font:400 20px/1.45 Switzer;margin:14px 0 0;max-width:400px"><strong>${lab}</strong> ${tx}</p></div>`).join("")}</div>`,
  after: `<p class="note" style="margin:46px 0 0">Each dot is a day. Figures are approximate, as reported after launch.</p>`,
};

/* ---------- onboarding ---------- */
SPECS["illus-flow-onboarding"] = {
  eyebrow: "User flow · First-time setup", tag: "b",
  title: "Four setup groups, and none of them a straight line",
  flow: {
    cols: 4, colW: 270, gapX: 64, rowH: 90, gapY: 34,
    nodes: [
      { id: "a", c: 0, r: 0, h: 200, k: "b stack", t: card("1", "App basics", "") },
      { id: "b", c: 1, r: 0, h: 200, shape: "dash", cls: "stack", t: `<span class="k">2</span><span class="hd" style="color:var(--ink)">Monetisation</span><span class="sub">Can be skipped. Payment details can come later.</span>` },
      { id: "c", c: 2, r: 0, h: 200, k: "l stack", t: card("3", "Release track", "") },
      { id: "d", c: 3, r: 0, h: 200, k: "g stack", t: card("4", "Release", "Production setup stays locked until mandatory details are complete.") },
      { id: "p", c: 0, r: 1, cs: 4, k: "y left", t: `<span class="k" style="margin:0 24px 0 0;display:inline">In parallel</span>Early development testing, on a test device option or a device farm, with testers added by hand or by upload` },
    ],
    edges: [{ f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" }, { f: "c.r", t: "d.l" }],
  },
  after: `<p class="note" style="margin:34px 0 0;font-size:19px">“Save and exit” is available throughout, so a first-time developer doesn’t have to finish in one sitting.</p>`,
};

/* ---------- structural shift ---------- */
SPECS["ia-before-after"] = {
  eyebrow: "The structural shift", tag: "l",
  title: "One linear submission became shared setup plus independent tracks",
  html: `<span class="tag sm p">Before · one app, one submission</span>
   <div style="display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr 40px 1fr;align-items:center;margin-top:20px">
     ${["Upload", "Targeting", "Store details", "Review"].map((t) => `<div class="box" style="min-height:84px;font-size:22px">${t}</div>`).join(ARROW.replace('width="48"', 'width="40"'))}</div>
   <p class="note" style="margin:18px 0 0;font-size:19px">One version in review blocks everything behind it, test builds included.</p>
   <div style="height:1.5px;background:var(--line);margin:44px 0 38px"></div>
   <span class="tag sm g">After · shared app setup, independent release tracks</span>
   <div style="display:grid;grid-template-columns:380px 64px 1fr;align-items:center;margin-top:20px">
     <div class="box b stack" style="padding:28px 30px;min-height:300px;justify-content:flex-start"><span class="hd">App setup</span><span class="sub" style="font-size:20px;line-height:2">Availability<br>Privacy<br>Content rating</span></div>
     ${ARROW}
     <div style="display:grid;gap:16px">
       ${["Release track · OS A", "Release track · OS B", "Release track · per device type"].map((t) => `<div class="box g" style="justify-content:space-between;min-height:84px;font-size:22px"><span>${t}</span><span class="note" style="font-size:17px">listing · releases · history</span></div>`).join("")}</div></div>
   <p class="note" style="margin:22px 0 0;font-size:19px">Each track can be live, in review or in test at the same time.</p>`,
};
