const D = (total, solid, first = "") => Array.from({ length: total }, (_, i) => `<i class="${i < solid ? (i < first.n ? first.c : "") : "off"}"></i>`).join("");
const Dots = (total, solid, hiN = 0, hiC = "hi") => Array.from({ length: total }, (_, i) => `<i class="${i >= solid ? "off" : i < hiN ? hiC : ""}"></i>`).join("");
const card = (k, hd, sub) => `<span class="k">${k}</span><span class="hd">${hd}</span><span class="sub">${sub}</span>`;

const SPECS = {};

/* ---------- 01 chain ---------- */
SPECS["illus-chain"] = {
  eyebrow: "Why one problem became many tickets", tag: "p",
  title: "A reply the developer could not see became a second ticket",
  flow: {
    cols: 5, colW: 203, gapX: 64, rowH: 150,
    nodes: [
      { id: "1", c: 0, r: 0, k: "b stack", t: `<span class="k">1</span>Developer sends a case through the form` },
      { id: "2", c: 1, r: 0, k: "stack", t: `<span class="k">2</span>The reply goes to their email` },
      { id: "3", c: 2, r: 0, k: "stack", t: `<span class="k">3</span>The team misses a follow-up` },
      { id: "4", c: 3, r: 0, k: "b stack", t: `<span class="k">4</span>Developer raises the same request again` },
      { id: "5", c: 4, r: 0, k: "p stack", t: `<span class="k">5</span>A duplicate ticket for support` },
    ],
    edges: [{ f: "1.r", t: "2.l" }, { f: "2.r", t: "3.l" }, { f: "3.r", t: "4.l" }, { f: "4.r", t: "5.l" }],
  },
  after: `<p class="note" style="margin:34px 0 0;font-size:19px">With nothing in the console to check, raising the request again was the only way to follow up.</p>`,
};

/* ---------- baseline ---------- */
SPECS["illus-dots-baseline"] = {
  eyebrow: "The baseline", tag: "o", title: "Almost all of it was real demand",
  html: `<div style="display:flex;gap:110px;align-items:flex-end">
   <div style="flex:1"><div class="big">~13.9k</div>
     <p style="font:400 24px/1.45 Switzer;margin:26px 0 0;max-width:540px"><strong>Cases</strong> came through the Contact Us form over eight months. The PM and the support team gave me the number.</p></div>
   <div><div class="dots">${Dots(100, 100, 2)}</div>
     <div style="display:flex;align-items:center;gap:22px;margin-top:30px"><span class="num">~2%</span><p class="note" style="margin:0;font-size:19px;line-height:1.4;max-width:260px"><strong style="color:var(--ink)">Spam.</strong> The other 98 of every 100 cases were developers who needed help.</p></div></div></div>`,
  after: `<p class="note" style="margin:46px 0 0">Source: the support team's case counts, Contact Us form.</p>`,
};

/* ---------- reasons ---------- */
SPECS["illus-reasons"] = {
  eyebrow: "Research", tag: "l", title: "Four reasons developers wrote in",
  html: `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:24px">
   ${[["While submitting", "b", "Devices, testing, what next", "Questions during the submission itself"],
      ["After submitting", "y", "Status and how long it takes", "Most queries were about publishing time"],
      ["About a message", "g", "Why it failed, what it asks", "A failed app, or a requested certificate"],
      ["About money", "p", "Payments, accounts, tax", "Anything to do with getting paid"]]
      .map(([k, c, h, s]) => `<div class="box ${c} stack" style="min-height:250px;align-items:flex-start;justify-content:flex-start;padding:26px">${card(k, h, s)}</div>`).join("")}</div>`,
};

/* ---------- split ---------- */
SPECS["illus-dots-split"] = {
  eyebrow: "Research", tag: "l", title: "Two internal teams took the cases",
  html: `<div style="display:flex;gap:96px">
   ${[[50, "o", "DART", "~50%", "of cases went to the <strong>developer relations team</strong>, DART."],
      [50, "l", "ASQS", "~50%", "went to the <strong>content-quality team</strong>, ASQS."],
      [80, "p", "Content policy", "~80%", "of the ASQS cases were about <strong>content policy</strong>."]]
      .map(([n, c, tg, big, tx]) => `<div><div class="dots">${D(100, n)}</div>
        <div style="margin-top:30px"><span class="tag sm ${c}">${tg}</span></div>
        <div class="num" style="margin-top:16px">${big}</div>
        <p style="font:400 20px/1.45 Switzer;margin:14px 0 0;max-width:330px">${tx}</p></div>`).join("")}</div>`,
  after: `<p class="note" style="margin:46px 0 0">Shares of Contact Us cases, from the plan's analysis.</p>`,
};

/* ---------- strategy ---------- */
SPECS["illus-strategy"] = {
  eyebrow: "Strategy", tag: "g", title: "Three steps, each one unlocking the next",
  flow: {
    cols: 3, colW: 320, gapX: 156, rowH: 230,
    nodes: [
      { id: "a", c: 0, r: 0, k: "o stack", t: card("1A", "Find", "Support gets its own entry in the navigation") },
      { id: "b", c: 1, r: 0, k: "l stack", t: card("1B", "Follow", "Every case gets a page, a thread and a status") },
      { id: "c", c: 2, r: 0, k: "g stack", t: card("2", "Answer", "The assistant answers first, and opens a case only if it must") },
    ],
    edges: [{ f: "a.r", t: "b.l", label: "a way in to open a case", w: 130, dy: -46 }, { f: "b.r", t: "c.l", label: "somewhere for chat to hand off", w: 140, dy: -46 }],
    unders: [{ f: "a", t: "b", k: "g", text: "Phase 1 · about 47% fewer tickets" }, { f: "c", t: "c", k: "g", text: "Phase 2 · about 87% fewer tickets" }],
  },
};

/* ---------- flow before ---------- */
SPECS["illus-flow-before"] = {
  eyebrow: "User flow · Before", tag: "p",
  title: "Only the form is in the console. Everything after it is in the inbox",
  flow: {
    cols: [230, 300, 300, 300], gapX: 48, rowH: 130,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Developer needs help" },
      { id: "a", c: 1, r: 0, t: "Creates a case on the console with the Contact Us form" },
      { id: "b", c: 2, r: 0, t: "Receives a confirmation email" },
      { id: "c", c: 3, r: 0, t: "Support team emails the solution" },
    ],
    edges: [{ f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l", both: true }],
    unders: [{ f: "a", t: "a", k: "g", text: "In the console" }, { f: "b", t: "c", k: "p", text: "In the developer's email" }],
  },
};

/* ---------- flow after ---------- */
SPECS["illus-flow-after"] = {
  eyebrow: "User flow · After", tag: "g", title: "Everything stays in the console",
  flow: {
    cols: [200, 220, 220, 220, 220], gapX: 48, rowH: 150,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Developer needs help" },
      { id: "a", c: 1, r: 0, t: "Creates a case on the console with the Contact Us form" },
      { id: "b", c: 2, r: 0, k: "g", t: "Gets a confirmation and a case ID, and lands on the case page" },
      { id: "c", c: 3, r: 0, k: "g", t: "Follows up or re-opens the case on the case page" },
      { id: "d", c: 4, r: 0, k: "g", t: "Case management page: every case in one place" },
    ],
    edges: [{ f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" }, { f: "c.r", t: "d.l" }],
    unders: [{ f: "a", t: "d", k: "g", text: "Everything happens in the console" }],
  },
  legend: [{ k: "g", t: "New pages" }],
};

/* ---------- status ---------- */
SPECS["illus-status"] = {
  eyebrow: "The status model", tag: "b", title: "The status says whose move it is",
  flow: {
    cols: 4, colW: 270, gapX: 64, rowH: 230,
    nodes: [
      { id: "a", c: 0, r: 0, k: "o stack", t: card("Support's move", "Open", "Submitted. Waiting for the team to acknowledge it.") },
      { id: "b", c: 1, r: 0, k: "o stack", t: card("Support's move", "Pending support action", "Acknowledged and triaged. The team is working on it.") },
      { id: "c", c: 2, r: 0, k: "b stack", t: card("Your move", "Pending developer action", "The team needs something from the developer.") },
      { id: "d", c: 3, r: 0, k: "g stack", t: card("Done", "Resolved", "Resolution sent. The developer can re-open it, and the case ID stays the same.") },
    ],
    edges: [{ f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l", both: true }, { f: "c.r", t: "d.l" }],
  },
  legend: [{ k: "o", t: "Waiting on support" }, { k: "b", t: "Waiting on the developer" }, { k: "g", t: "Closed" }],
};

/* ---------- teams ---------- */
SPECS["illus-teams"] = {
  eyebrow: "Mapping to the internal teams", tag: "l",
  title: "One case, shared by the developer and the teams behind the form",
  flow: {
    cols: [280, 360, 460], gapX: 86, rowH: 96, gapY: 18,
    nodes: [
      { id: "dev", c: 0, r: 0, rs: 3, k: "b stack mid", t: card("Developers", "Raise a case", "Reply, and see its status.") },
      { id: "case", c: 1, r: 0, rs: 3, k: "g stack mid", t: card("One thread", "The case", "One status. One place for replies, by console or email.") },
      { id: "dart", c: 2, r: 0, k: "o stack", t: `<span class="hd" style="font-size:24px;margin-bottom:6px">DART · developer relations</span><span class="sub" style="font-size:17px">Answers Contact Us cases and triages to other teams.</span>` },
      { id: "asqs", c: 2, r: 1, k: "l stack", t: `<span class="hd" style="font-size:24px;margin-bottom:6px">ASQS · content and quality</span><span class="sub" style="font-size:17px">Testing and content policy. Opens cases to request documents.</span>` },
      { id: "pm", c: 2, r: 2, shape: "dash", cls: "stack", t: `<span class="hd" style="font-size:24px;margin-bottom:6px;color:var(--ink)">Partner managers</span><span class="sub" style="font-size:17px">Managed partners. Moved onto the same tool in a later phase.</span>` },
    ],
    edges: [{ f: "dev.r", t: "case.l", both: true }, { f: "case.r", t: "dart.l", both: true }, { f: "case.r", t: "asqs.l", both: true }, { f: "case.r", t: "pm.l", both: true, dash: true }],
  },
};

/* ---------- teams change ---------- */
SPECS["illus-teams-change"] = {
  eyebrow: "Internal teams", tag: "o", title: "What changed for each team",
  html: `<div style="display:grid;grid-template-columns:210px 1fr 48px 1fr;gap:18px 20px;align-items:stretch">
   <span></span><span class="tag sm p" style="justify-self:start">Before</span><span></span><span class="tag sm g" style="justify-self:start">Now</span>
   ${[["DART", "Developer relations", "o", "Replied by email. A follow-up arrived as a new case.", "Same workflow, but developers can reply, so replies land on the same case."],
      ["ASQS", "Content and quality", "l", "Asked for documents by email. A follow-up came back through a new case, sometimes to someone else.", "Opens the case itself as pending developer action. The developer answers on it."],
      ["Partner managers", "Managed partners", "b", "Email and messages.", "Left as they were at first. On the same tool in a later phase."]]
      .map(([n, s, c, bf, nw]) => `<div style="align-self:center"><span class="tag sm ${c}">${n}</span><div class="note" style="margin-top:8px">${s}</div></div>
        <div class="box left" style="min-height:104px">${bf}</div>
        <svg width="48" height="20" viewBox="0 0 48 20" style="align-self:center"><path d="M4 10 H40 M33 3 L41 10 L33 17" fill="none" stroke="#1e1e1e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div class="box g left">${nw}</div>`).join("")}</div>`,
};

/* ---------- flow combined ---------- */
SPECS["illus-flow-combined"] = {
  eyebrow: "User flow · After", tag: "g", title: "One case moves between the developer, DART and ASQS",
  flow: {
    cols: [190, 260, 280, 330], gapX: 66, rowH: 110, gapY: 40,
    nodes: [
      { id: "dev", c: 0, r: 0, shape: "pill", k: "b", t: "Developer needs help" },
      { id: "links", c: 1, r: 0, k: "b", t: "Prompted links on the Contact Us page" },
      { id: "still", c: 2, r: 0, k: "b", t: "Still needs help: creates a case on the console" },
      { id: "one", c: 3, r: 0, rs: 2, k: "g", t: `<span><strong style="font-size:21px">One case, one thread.</strong><br>The developer, DART and ASQS all reply on it, by console or email.</span>` },
      { id: "asqs0", c: 0, r: 1, shape: "pill", k: "l", t: "ASQS needs a document" },
      { id: "open", c: 2, r: 1, k: "l", t: "Opens a case as pending developer action" },
      { id: "dart", c: 3, r: 2, k: "o", t: "DART acknowledges by email and triages. Testing and content-policy cases go to ASQS" },
      { id: "asqs", c: 2, r: 2, k: "l", t: "ASQS answers on the same case, from the backend tool" },
      { id: "upd", c: 3, r: 3, k: "o", t: "DART updates the solution by email and on the portal" },
      { id: "q", c: 2, r: 3, shape: "dec", h: 150, t: "Developer has more questions?" },
      { id: "res", c: 1, r: 3, shape: "end", t: "Case resolved" },
      { id: "rep", c: 2, r: 4, k: "b", t: "Replies on the case, by console or email" },
    ],
    edges: [
      { f: "dev.r", t: "links.l" }, { f: "links.r", t: "still.l" },
      { f: "still.r", t: "one.l" },
      { f: "asqs0.r", t: "open.l" },
      { f: "open.r", t: "one.l" },
      { f: "one.b", t: "dart.t" },
      { f: "dart.l", t: "asqs.r", both: true },
      { f: "dart.b", t: "upd.t" },
      { f: "upd.l", t: "q.r" },
      { f: "q.l", t: "res.r", label: "no" },
      { f: "q.b", t: "rep.t", label: "yes" },
      { f: "rep.r", t: "one.r", route: [["one.r+30", "rep.cy"], ["one.r+30", "one.cy"]], label: "the reply lands on the same case", seg: 0, lp: 0.45, dy: 30 },
    ],
  },
  legend: [{ k: "b", t: "Developer" }, { k: "o", t: "DART" }, { k: "l", t: "ASQS" }, { k: "g", t: "Shared case" }],
};

/* ---------- assistant logic ---------- */
SPECS["illus-assistant-logic"] = {
  eyebrow: "What I defined with the MarTech team", tag: "b", title: "Three behaviours: answer, never dead-end, escalate",
  flow: {
    cols: 3, colW: 380, gapX: 66, rowH: 100, gapY: 96,
    nodes: [
      { id: "q", c: 1, r: 0, shape: "pill", k: "b", t: "A developer asks a question" },
      { id: "a", c: 0, r: 1, k: "o stack", t: card("01 · Search the docs", "Show the pages that answer it", "The question is matched to documents, and the content is structured so the right pages come first.") },
      { id: "b", c: 1, r: 1, k: "g stack", t: card("02 · No document found", "No dead end", "The developer creates a ticket inside the chat, without leaving it.") },
      { id: "c", c: 2, r: 1, k: "p stack", t: card("03 · A critical issue", "Expedite it", "Raised straight to customer support. The developer sees it at once, mapped to their app, with the ticket ID in the chat.") },
    ],
    edges: [
      { f: "q.b", t: "a.t", label: "a document answers it", seg: 1, lp: 0.5 },
      { f: "q.b", t: "b.t", label: "no document found", lp: 0.68 },
      { f: "q.b", t: "c.t", label: "it is urgent", seg: 1, lp: 0.5 },
    ],
  },
};

/* ---------- northstar ---------- */
SPECS["illus-flow-northstar"] = {
  eyebrow: "User flow · The North Star", tag: "g", title: "Chat from anywhere, and a case only if the chat cannot resolve it",
  flow: {
    cols: [170, 215, 235, 235, 235], gapX: 48, rowH: 112, gapY: 36,
    nodes: [
      { id: "s", c: 0, r: 1, shape: "pill", k: "b", t: "Developer needs help" },
      { id: "i", c: 1, r: 1, k: "b", t: "Has an issue anywhere. Opens the chat bubble at the bottom" },
      { id: "t", c: 2, r: 1, k: "g", t: "Types the query and gets a live resolution, by bot or human" },
      { id: "n", c: 3, r: 0, k: "y", t: "No resolution: opens a detailed case" },
      { id: "cp", c: 4, r: 0, k: "y", t: "Case page: follow up or re-open" },
      { id: "r", c: 3, r: 2, k: "y", t: "Resolved: kept for future reference" },
      { id: "m", c: 4, r: 2, k: "g", t: "Case management page: every case together" },
    ],
    edges: [
      { f: "s.r", t: "i.l" }, { f: "i.r", t: "t.l" },
      { f: "t.r", t: "n.l", label: "no resolution", seg: 1, lp: 0.5, dx: 70 },
      { f: "t.r", t: "r.l", label: "resolved", seg: 1, lp: 0.5, dx: 56 },
      { f: "n.r", t: "cp.l" }, { f: "cp.b", t: "m.t" }, { f: "r.r", t: "m.l" },
    ],
  },
};

/* ---------- impact ---------- */
SPECS["illus-dots-impact"] = {
  eyebrow: "Impact", tag: "g", title: "Tickets remaining, for every 100 at the baseline",
  html: `<div style="display:flex;gap:96px">
   ${[[100, "100", "Baseline.", "The support team's ticket count before the case system."],
      [53, "~53", "After Phase 1.", "About 47% fewer tickets, as repeat tickets stopped."],
      [13, "~13", "After Phase 2.", "About 87% fewer tickets, as the assistant answered first."]]
      .map(([n, big, lab, tx]) => `<div><div class="dots">${Dots(100, n, 0)}</div>
        <div class="num" style="margin-top:30px">${big}</div>
        <p style="font:400 20px/1.45 Switzer;margin:14px 0 0;max-width:320px"><strong>${lab}</strong> ${tx}</p></div>`).join("")}</div>`,
  after: `<p class="note" style="margin:46px 0 0">Each ring is a ticket that no longer reached support. Both reductions are measured against the same baseline. Figures rounded.</p>`,
};

/* ---------- asqs before ---------- */
SPECS["illus-flow-asqs-before"] = {
  eyebrow: "User flow · Before", tag: "p", title: "ASQS asking for a document: a question means a new case",
  flow: {
    cols: [258, 258, 258, 258], gapX: 80, rowH: 96, gapY: 36,
    nodes: [
      { id: "n1", c: 0, r: 0, k: "l", t: "ASQS needs documents from the developer, or the app cannot be published" },
      { id: "n2", c: 1, r: 0, k: "l", t: "ASQS puts the app on hold and emails the developer" },
      { id: "n3", c: 2, r: 0, k: "b", t: "Developer replies by email: asks about the document, or sends it" },
      { id: "e1", c: 3, r: 0, shape: "end", t: "End" },
      { id: "n5", c: 0, r: 1, k: "l", t: "ASQS sets the app status to fail" },
      { id: "d1", c: 0, r: 2, shape: "dec", h: 140, t: "Developer has questions?" },
      { id: "n6", c: 1, r: 2, k: "b", t: "Developer raises a new case with the Contact Us form" },
      { id: "d2", c: 2, r: 2, shape: "dec", h: 160, t: "Category chosen by the developer" },
      { id: "n8", c: 3, r: 2, k: "o", t: "DART receives the case" },
      { id: "n9", c: 3, r: 3, k: "o", t: "DART triages it to the ASQS team" },
      { id: "n7", c: 2, r: 4, k: "l", t: "ASQS receives the case and emails the solution" },
      { id: "n10", c: 3, r: 4, k: "l", t: "ASQS team responds to DART" },
      { id: "e2", c: 2, r: 5, shape: "end", t: "End" },
      { id: "n11", c: 3, r: 5, k: "o", t: "DART emails the solution to the developer" },
    ],
    edges: [
      { f: "n1.r", t: "n2.l", label: "managed", lp: 0.5, dy: -20 }, { f: "n2.r", t: "n3.l" }, { f: "n3.r", t: "e1.l" },
      { f: "n1.b", t: "n5.t", label: "unmanaged", dx: 52 }, { f: "n5.b", t: "d1.t" },
      { f: "d1.r", t: "n6.l", label: "yes", dy: -20 }, { f: "n6.r", t: "d2.l" },
      { f: "d2.r", t: "n8.l", label: "DART", seg: 0, lp: 0.5, dy: -22 },
      { f: "d2.b", t: "n7.t", label: "ASQS", dx: 36 },
      { f: "n8.b", t: "n9.t" }, { f: "n9.b", t: "n10.t" }, { f: "n10.b", t: "n11.t" },
      { f: "n7.b", t: "e2.t" }, { f: "n11.l", t: "e2.r" },
    ],
  },
  legend: [{ k: "l", t: "ASQS" }, { k: "o", t: "DART" }, { k: "b", t: "Developer" }],
};

/* ---------- asqs after ---------- */
SPECS["illus-flow-asqs-after"] = {
  eyebrow: "User flow · After", tag: "g", title: "ASQS asking for a document: the case does the talking",
  flow: {
    cols: [290, 320, 320, 260], gapX: 28, rowH: 96, gapY: 40,
    nodes: [
      { id: "a", c: 0, r: 0, k: "l", t: "ASQS needs documents from the developer" },
      { id: "b", c: 1, r: 0, k: "g", t: "ASQS opens a case with the status pending developer action" },
      { id: "c", c: 2, r: 0, k: "b", t: "Developer gets an email about the case" },
      { id: "q", c: 2, r: 1, shape: "dec", h: 160, t: "Developer has questions?" },
      { id: "n", c: 3, r: 1, k: "b", t: "Submits the document on the case with Add attachment" },
      { id: "e", c: 3, r: 2, shape: "end", t: "End" },
      { id: "r", c: 2, r: 2, k: "g", t: "Developer replies on the case" },
      { id: "s", c: 2, r: 3, k: "l", t: "ASQS answers from the backend tool" },
      { id: "t", c: 2, r: 4, k: "g", t: "Developer gets the response by email or on the case" },
    ],
    edges: [
      { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" }, { f: "c.b", t: "q.t" },
      { f: "q.r", t: "n.l", label: "no", dy: -20 }, { f: "n.b", t: "e.t" },
      { f: "q.b", t: "r.t", label: "yes", dx: 28 },
      { f: "r.b", t: "s.t" }, { f: "s.b", t: "t.t" },
      { f: "t.l", t: "q.l", route: [["q.l-60", "t.cy"], ["q.l-60", "q.cy"]], label: "more questions", seg: 1, lp: 0.5 },
    ],
  },
  legend: [{ k: "l", t: "ASQS" }, { k: "b", t: "Developer" }, { k: "g", t: "On the case" }],
};

/* ---------- dart ---------- */
SPECS["illus-flow-dart"] = {
  eyebrow: "User flow · After", tag: "g", title: "Unmanaged developers: prompted links first, then one case",
  flow: {
    cols: [170, 240, 240, 320], gapX: 56, rowH: 96, gapY: 36,
    nodes: [
      { id: "s", c: 0, r: 0, shape: "pill", k: "b", t: "Developer needs help" },
      { id: "a", c: 1, r: 0, k: "b", t: "Prompted links on the Contact Us page" },
      { id: "b", c: 2, r: 0, k: "b", t: "Still needs help" },
      { id: "c", c: 3, r: 0, k: "b", t: "Creates a case on the console" },
      { id: "tri", c: 2, r: 1, shape: "dash", t: "Triages to internal teams as needed" },
      { id: "d", c: 3, r: 1, k: "o", t: "DART receives the case on the backend tool and sends an acknowledgement" },
      { id: "u", c: 3, r: 2, k: "o", t: "DART updates the solution by email and on the portal" },
      { id: "q", c: 3, r: 3, shape: "dec", h: 160, t: "Developer has more questions?" },
      { id: "res", c: 2, r: 3, k: "g", t: "Case is resolved" },
      { id: "end", c: 1, r: 3, shape: "end", t: "End" },
      { id: "em", c: 2, r: 4, k: "b", t: "Replies by email" },
      { id: "po", c: 3, r: 4, k: "b", t: "Replies on the portal", style: "margin-left:0" },
      { id: "rcv", c: 3, r: 5, k: "o", t: "DART receives the reply on the same case and triages it" },
    ],
    edges: [
      { f: "s.r", t: "a.l" }, { f: "a.r", t: "b.l" }, { f: "b.r", t: "c.l" },
      { f: "c.b", t: "d.t" }, { f: "d.l", t: "tri.r", both: true },
      { f: "d.b", t: "u.t" }, { f: "u.b", t: "q.t" },
      { f: "q.l", t: "res.r", label: "no" }, { f: "res.l", t: "end.r" },
      { f: "q.b", t: "po.t", label: "yes", dx: 26 },
      { f: "q.b", t: "em.t" },
      { f: "po.b", t: "rcv.t" }, { f: "em.b", t: "rcv.l" },
      { f: "rcv.r", t: "u.r", route: [["rcv.r+40", "rcv.cy"], ["rcv.r+40", "u.cy"]], label: "the case keeps updating", seg: 1, lp: 0.5, w: 110 },
    ],
  },
  legend: [{ k: "b", t: "Developer" }, { k: "o", t: "DART" }],
};

/* ---------- plan ---------- */
SPECS["illus-plan"] = {
  eyebrow: "The plan, and what followed", tag: "o", title: "The assistant moved from the plan's Phase 3 to Phase 2",
  flow: {
    cols: [150, 330, 330, 330], gapX: 44, rowH: 130, gapY: 120,
    nodes: [
      { id: "pl", c: 0, r: 0, k: "plain", t: "Planned" },
      { id: "p1", c: 1, r: 0, k: "stack", t: card("Phase 1", "Case tool", "For unmanaged developers") },
      { id: "p2", c: 2, r: 0, k: "stack", t: card("Phase 2", "Managed partners", "And partner managers") },
      { id: "p3", c: 3, r: 0, k: "stack", t: `<span class="k">Phase 3</span><span class="hd" style="font-size:26px">Trends, inline help, resolution time, and</span><span class="tag sm o" style="margin-top:2px">AI assistant</span>` },
      { id: "dl", c: 0, r: 1, k: "plain", t: "Delivered" },
      { id: "d1", c: 1, r: 1, k: "g stack", t: card("Phase 1", "Case management", "And the new help navigation") },
      { id: "d2", c: 2, r: 1, k: "o stack", t: card("Phase 2", "The AI assistant", "Brought forward from Phase 3") },
    ],
    edges: [{ f: "p3.b", t: "d2.t", label: "brought forward", seg: 1, lp: 0.5, dy: 0 }],
  },
};

/* ---------- stories ---------- */
const story = (n, r, c) => `<div class="box left" style="justify-content:space-between;padding:14px 18px;font-size:19px"><span>${n}</span><span class="tag sm ${c}">${r}</span></div>`;
SPECS["illus-stories"] = {
  eyebrow: "User stories", tag: "b", title: "Fourteen stories, ranked by priority",
  html: `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:40px;align-items:start">
   <div><div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:3.5px solid var(--spark);padding-bottom:10px;margin-bottom:16px"><span class="num" style="font-size:54px">P0</span><span class="hand" style="font-size:19px;color:var(--muted)">First release · 6</span></div>
     <div style="display:grid;gap:10px">${[["Create a case", "Developer", "b"], ["See the status", "Developer", "b"], ["Reply", "Developer", "b"], ["View, respond, triage", "DART", "o"], ["View and reply", "ASQS", "l"], ["Request documents", "ASQS", "l"]].map(([n, r, c]) => story(n, r, c)).join("")}</div></div>
   <div><div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:3.5px solid var(--ink);padding-bottom:10px;margin-bottom:16px"><span class="num" style="font-size:54px">P1</span><span class="hand" style="font-size:19px;color:var(--muted)">Next · 7</span></div>
     <div style="display:grid;gap:10px">${[["Pick my app", "Developer", "b"], ["Re-open a case", "Developer", "b"], ["Get notified", "Developer", "b"], ["Documentation links", "Developer", "b"], ["Managed partners", "Developer", "b"], ["See everything", "Partner mgr", "p"], ["Control access", "Partner mgr", "p"]].map(([n, r, c]) => story(n, r, c)).join("")}</div></div>
   <div><div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px dashed rgba(30,30,30,.4);padding-bottom:10px;margin-bottom:16px"><span class="num" style="font-size:54px">P2</span><span class="hand" style="font-size:19px;color:var(--muted)">Later · 1</span></div>
     <div style="display:grid;gap:10px">${story("Estimated resolution time", "Developer", "b").replace('class="box left"', 'class="box left dash" ')}</div></div></div>`,
  spark: true,
};

/* ---------- form ---------- */
const hdr = (t, c) => `<span class="tag sm ${c}" style="justify-self:start">${t}</span>`;
SPECS["illus-form"] = {
  eyebrow: "Case form structure", tag: "y", title: "Category, then topic, then only the fields that topic needs",
  html: `<div style="display:grid;grid-template-columns:330px 400px 420px;column-gap:61px;margin-bottom:20px">${hdr("Category", "b")}${hdr("Topic · for Appstore", "o")}${hdr("Fields · for app submission", "l")}</div>`,
  flow: {
    cols: [330, 400, 420], gapX: 61, gapY: 14, rowH: 64,
    nodes: [
      { id: "c1", c: 0, r: 0, k: "g left", t: "Appstore" },
      { id: "c2", c: 0, r: 1, t: "Appstore on Windows", cls: "left" },
      { id: "c3", c: 0, r: 2, t: "Developer account", cls: "left" },
      { id: "c4", c: 0, r: 3, t: "GameOn", cls: "left" },
      { id: "t1", c: 1, r: 0, k: "g left", t: "App submission and update" },
      { id: "t2", c: 1, r: 1, t: "App test results", cls: "left" },
      { id: "t3", c: 1, r: 2, t: "Content policy and test results", cls: "left" },
      { id: "t4", c: 1, r: 3, t: "Payment, tax and reporting", cls: "left" },
      { id: "t5", c: 1, r: 4, t: "Feedback", cls: "left" },
      { id: "f1", c: 2, r: 0, rs: 1, k: "l stack", t: `<span class="hd" style="font-size:21px;margin:0 0 2px">App name, ID or package</span><span class="sub" style="font-size:16px">Mandatory · free text</span>`, h: 78 },
      { id: "f2", c: 2, r: 1, rs: 1, k: "l stack", t: `<span class="hd" style="font-size:21px;margin:0 0 2px">Current app status</span><span class="sub" style="font-size:16px">Optional · drop-down of seven states</span>`, h: 78 },
      { id: "f3", c: 2, r: 2, rs: 1, k: "l stack", t: `<span class="hd" style="font-size:21px;margin:0 0 2px">Description</span><span class="sub" style="font-size:16px">Prompts for the time of the error and details</span>`, h: 78 },
    ],
    edges: [{ f: "c1.r", t: "t1.l" }, { f: "t1.r", t: "f1.l" }],
  },
  after: `<div class="box left y" style="margin-top:34px;font-size:21px;padding:20px 26px"><span><strong>Always:</strong> a subject, a description, and an attachment up to 5 MB. Topics such as feedback ask for nothing more.</span></div>`,
};
