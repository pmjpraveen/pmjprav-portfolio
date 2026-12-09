const card = (k, hd, sub) => `<span class="k">${k}</span><span class="hd">${hd}</span><span class="sub">${sub}</span>`;
const ARROW = `<svg width="48" height="20" viewBox="0 0 48 20" style="align-self:center;justify-self:center"><path d="M4 10 H40 M33 3 L41 10 L33 17" fill="none" stroke="#1e1e1e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const SPECS = {};

/* ---------- persona ---------- */
SPECS["illus-persona"] = {
  eyebrow: "Persona · illustrative", tag: "l",
  title: "Ananya needs to discuss the numbers where she finds them",
  html: `<div style="display:grid;grid-template-columns:340px 1fr;gap:24px">
   <div class="box l stack" style="padding:30px;min-height:470px;justify-content:flex-start">
     <div style="width:96px;height:96px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center;font:700 52px/1 Kalam,cursive;margin-bottom:22px">A</div>
     <span class="hd" style="font-size:34px;font-weight:500;letter-spacing:-.02em">Ananya Iyer</span>
     <span class="sub" style="font-size:20px;margin:6px 0 26px;color:var(--ink)">A GBE leader on the Executive Leadership Meeting Platform</span>
     <span class="k">Her question</span>
     <span class="sub" style="font-size:19px;color:var(--ink)">How can I see the offerings data for my specific GBEs?</span></div>
   <div style="display:grid;gap:24px">
     <div class="box g stack" style="padding:24px 28px"><span class="k">She wants</span><span style="font-size:23px">To comment on the exact widget she is looking at, and keep the conversation in the product.</span></div>
     <div class="box o stack" style="padding:24px 28px"><span class="k">She’s frustrated by</span><span style="font-size:23px">Comments that say too little, so she goes back to email and chat threads.</span></div>
     <div class="box b stack" style="padding:24px 28px"><span class="k">She needs from comments</span><span style="font-size:23px">To see which widget a comment is about, follow the threads, and find where she has already commented.</span></div></div>
  </div>`,
  after: `<p class="note" style="margin:34px 0 0;font-size:19px">Ananya is a composite of the platform’s users, not a real person.</p>`,
};

/* ---------- challenge ---------- */
SPECS["illus-problems"] = {
  eyebrow: "The challenge", tag: "o",
  title: "Comments existed, but people still left the product to talk",
  html: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px">
   ${[["01", "o", "Email and chat instead", "Users struggled to communicate in the application, so conversations moved to email and chat threads."],
      ["02", "p", "Too little detail", "In an ERP app with vast data, the existing comment feature told people too little."],
      ["03", "y", "No way to point at a widget", "Categorised comments existed, but there was no good way to attach a comment to a widget."]]
      .map(([k, c, h, s]) => `<div class="box ${c} stack" style="min-height:290px;justify-content:flex-start;padding:26px">${card(k, h, s)}</div>`).join("")}</div>`,
  after: `<p class="note" style="margin:40px 0 0;font-size:19px">The ask: help users add comments on each page, and make them more engaging.</p>`,
};

/* ---------- test ---------- */
SPECS["illus-test"] = {
  eyebrow: "Validating the design", tag: "b",
  title: "The first test failed. The second one didn’t.",
  html: `<div style="display:grid;grid-template-columns:1fr 64px 1fr;align-items:center">
   <div class="box o stack" style="padding:28px 32px;min-height:340px;justify-content:flex-start">
     <span class="k">First test · dropdown in the header</span>
     <span class="hd" style="font-size:30px">Testers understood the idea, but couldn’t use it.</span>
     <span class="sub" style="font-size:21px;color:var(--ink);margin-top:12px">Many didn’t know how to use widget comments and added to the general section instead. They did correctly predict how to add a comment and where it would appear.</span></div>
   ${ARROW}
   <div class="box g stack" style="padding:28px 32px;min-height:340px;justify-content:flex-start">
     <span class="k">After the redesign</span>
     <span class="big" style="font-size:96px">9 of 10</span>
     <span class="sub" style="font-size:21px;color:var(--ink);margin-top:12px">testers completed the task in a later usability test.</span></div></div>`,
};

/* ---------- decisions ---------- */
SPECS["illus-decisions"] = {
  eyebrow: "What changed", tag: "g",
  title: "Four changes that answered what the test showed",
  html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
   ${[["01", "g", "Make the widget the starting point", "An icon on each widget, and a widget picker when adding a comment, so no one forgets to attach one."],
      ["02", "b", "Flat view, not threaded", "Fewer indents to crowd the panel, with the number of responses shown on each comment."],
      ["03", "y", "Keep what matters", "User names, responses and timestamps stay. Headshots and other lower-value details are reduced."],
      ["04", "l", "A space of her own", "Switch between all comments and a personal view of only her own, so she can see where she has commented."]]
      .map(([k, c, h, s]) => `<div class="box ${c} stack" style="min-height:230px;justify-content:flex-start;padding:26px">${card(k, h, s)}</div>`).join("")}</div>`,
};

/* ---------- results ---------- */
SPECS["illus-results"] = {
  eyebrow: "Results", tag: "g",
  title: "Easier to use, used more, and liked more",
  html: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px">
   ${[["Usability", "g", "90%", "+36%"], ["User engagement", "b", "72%", "+52%"], ["CSAT score", "y", "8.6", "+3.2"]]
      .map(([k, c, v, d]) => `<div class="box ${c} stack" style="padding:30px 32px;min-height:290px;justify-content:center"><span class="k">${k}</span><span class="big" style="font-size:104px">${v}</span><span class="hand" style="font-size:30px;margin-top:14px">${d}</span></div>`).join("")}</div>`,

};
