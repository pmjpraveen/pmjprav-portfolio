const card = (k, hd, sub) => `<span class="k">${k}</span><span class="hd">${hd}</span><span class="sub">${sub}</span>`;

const SPECS = {};

/* ---------- problems ---------- */
SPECS["illus-problems"] = {
  eyebrow: "The challenge", tag: "p",
  title: "Four problems, each one making the product harder to learn",
  html: `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:22px">
   ${[["01", "g", "Hard to find", "A confusing layout hid important features."],
      ["02", "o", "Slow to create", "Authors had trouble creating content."],
      ["03", "p", "No customisation", "Users couldn’t customise anything."],
      ["04", "y", "No reports", "There were no reports at all."]]
      .map(([k, c, h, s]) => `<div class="box ${c} stack" style="min-height:250px;justify-content:flex-start;padding:26px">${card(k, h, s)}</div>`).join("")}</div>`,
  after: `<p class="note" style="margin:40px 0 0;font-size:19px">Together they made the product harder for new users to learn.</p>`,
};

/* ---------- process ---------- */
SPECS["illus-process"] = {
  eyebrow: "Process", tag: "l",
  title: "Form a view, test it with people, refine it",
  flow: {
    cols: 5, colW: 220, gapX: 43, rowH: 280,
    nodes: [
      { id: "1", c: 0, r: 0, k: "g stack", t: card("1", "Analysis", "Customer Success gathered feedback on users’ challenges.") },
      { id: "2", c: 1, r: 0, k: "o stack", t: card("2", "Information architecture", "Layout and content redesigned around user needs.") },
      { id: "3", c: 2, r: 0, k: "p stack", t: card("3", "Wireframes and prototype", "Sketched, refined from feedback, then a detailed prototype.") },
      { id: "4", c: 3, r: 0, k: "y stack", t: card("4", "Usability testing", "With my team, Customer Success and a range of users.") },
      { id: "5", c: 4, r: 0, k: "b stack", t: card("5", "Visual design and style guide", "Colour, type and icons, written down to stay consistent.") },
    ],
    edges: [],
    unders: [{ f: "1", t: "4", k: "g", text: "<strong>Steps 1 to 4</strong> · each test fed back into the design" }, { f: "5", t: "5", text: "<strong>Step 5</strong> · kept it consistent later" }],
  },
};

/* ---------- results ---------- */
SPECS["illus-results"] = {
  eyebrow: "Results", tag: "g",
  title: "Easier to find, faster to make, more to engage with",
  html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
    <div class="box g stack" style="padding:30px 34px;min-height:230px;justify-content:center"><span class="big" style="font-size:96px">84%</span><span class="sub" style="font-size:22px;margin-top:10px">customer engagement</span></div>
    <div class="box o stack" style="padding:30px 34px;min-height:230px;justify-content:center"><span class="big" style="font-size:96px">+26%</span><span class="sub" style="font-size:22px;margin-top:10px">CSAT, from a 34% baseline</span></div></div>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:24px">
   ${[["Find", "p", "Features are easier to find", "The layout puts what people need first."],
      ["Create", "y", "A shorter creation flow", "Pitches take less time to make."],
      ["Engage", "b", "Reports and customisation", "Gave users more to engage with."]]
      .map(([k, c, h, s]) => `<div class="box ${c} stack" style="min-height:190px;justify-content:flex-start;padding:26px">${card(k, h, s)}</div>`).join("")}</div>`,
};

/* ---------- persona ---------- */
SPECS["illus-persona"] = {
  eyebrow: "Persona · illustrative", tag: "l",
  title: "Kavya is new to the app and just wants to make a pitch",
  html: `<div style="display:grid;grid-template-columns:340px 1fr;gap:24px">
   <div class="box l stack" style="padding:30px;min-height:470px;justify-content:flex-start">
     <div style="width:96px;height:96px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;font:700 52px/1 Kalam,cursive;margin-bottom:22px">K</div>
     <span class="hd" style="font-size:34px;font-weight:500;letter-spacing:-.02em">Kavya Rao</span>
     <span class="sub" style="font-size:20px;margin:6px 0 26px;color:var(--ink)">A new user who creates and shares pitches</span>
     <span class="k">Her situation</span>
     <span class="sub" style="font-size:19px;color:var(--ink)">Learning the product from scratch, and finding it hard to get started.</span></div>
   <div style="display:grid;gap:24px">
     <div class="box g stack" style="padding:24px 28px"><span class="k">She wants</span><span style="font-size:23px">To find what she needs, and get a pitch made quickly.</span></div>
     <div class="box o stack" style="padding:24px 28px"><span class="k">She’s frustrated by</span><span style="font-size:23px">A confusing layout, a slow creation flow, nothing to customise, and no reports.</span></div>
     <div class="box b stack" style="padding:24px 28px"><span class="k">She needs from the app</span><span style="font-size:23px">Features that are easy to find, a shorter way to create, and reports that explain themselves.</span></div></div>
  </div>`,
  after: `<p class="note" style="margin:34px 0 0;font-size:19px">Kavya is a composite of the users and feedback we worked from, not a real person.</p>`,
};
