## A developer wrote in, and heard nothing back | 01 · The silence

Picture a developer who has just shipped an app to Amazon's Appstore and hit a problem. They want to ask someone. First they have to find where.

Support was not in the developer console. It sat on a company-wide Contact Us page, among options meant for all of Amazon, and the developer had to pick their marketplace from a long category list before a route to developer support appeared.

![Step 1: the company-wide Contact Us form](/projects/two-way-communication/old-contact-1.png "Step 1 · A company-wide Contact Us page. The developer picks the marketplace from a category list.")
![Step 2: a route to developer support appears](/projects/two-way-communication/old-contact-2.png "Step 2 · Choosing the marketplace reveals a route to developer support.")

After sending, a developer got a confirmation and nothing else.

![Step 3: a plain confirmation](/projects/two-way-communication/old-contact-3.png "Step 3 · After sending, only a confirmation. Contact details are replaced.")

No case page, no status, nothing to open. Everything after the form ran over email. When a reply landed somewhere the developer didn't see it, they did the only thing left and wrote in again. One missed reply became a second ticket.

![How a reply the developer could not see became a second ticket](/projects/two-way-communication/illus-chain.png "Illustration · One missed reply became a duplicate ticket.")

![The old journey: a form, then everything in email](/projects/two-way-communication/illus-flow-before.png "The old journey · Only the form is in the console. Everything after it is in the inbox.")

I came in to fix this, and the first thing I did was ask the PM for case volume and map every route to support. The support team's numbers became the baseline: about 13.9k cases over eight months, and about 2% of them spam.

![Baseline: about 13.9k cases over eight months, about 2% spam](/projects/two-way-communication/illus-dots-baseline.png "Illustration · The baseline. About 2 in every 100 cases were spam.")

Developers were saying the same thing in their own words, and research agreed. Support was the largest theme in developer sentiment, and mostly negative.

![A developer forum post](/projects/two-way-communication/forum-voice.png "Forum · No one answers the contact form. Author details removed.")

![Developer sentiment by theme](/projects/two-way-communication/sentiment-themes.png "Research · Support is the largest theme, and mostly negative.")

## Behind the form were two teams, and a rival that got it right | 02 · The people

The plan I was given came with research on who writes in, and why.

![Four reasons developers wrote in](/projects/two-way-communication/illus-reasons.png "Illustration · Why developers wrote in.")

Behind the form, the cases went to two teams, DART and ASQS, with content policy beside them.

![Where the cases went: DART, ASQS and content policy](/projects/two-way-communication/illus-dots-split.png "Illustration · Where the cases went.")

The developers' words were blunt.

> “I have just stopped putting any apps here, and cannot recommend any developer to get into this store without support.”
> — A developer, on the forum

> “I have written many times in over three years, but have never received an actual response.”
> — A developer, in research feedback

Then I looked at how another store handled the same moment. Google Play Console suggests articles before a case can be submitted, then lets a developer track the case across teams. It showed a developer could follow their own case, and that articles could come first. The full benchmark is in the appendix.

::: decision Which case tool to build on
Options | Four case tools, compared
Chose | The existing internal tool
Because | It needed the least change.
:::

## Five questions to judge it by | 03 · The plan

Product management had written the plan in late 2023, before I joined. I designed within it, and I read it through HEART, so each part of the design answered a question about the developer.

::: rows
Happiness | Do developers feel heard? The signal is the forum posts and the support sentiment theme, which were the starting point.
Engagement | Do developers follow their own case, reply in the thread and use their app's Communications panel?
Adoption | Is support found and used from inside the console, not on a company-wide page?
Retention | Do developers stay in one case, or write in again? Duplicate tickets and re-opened cases show it.
Task success | Does a developer get an answer without a ticket, or a ticket that gets resolved? Tickets reaching support and turnaround show it.
:::

The plan's logic was simple: three steps, each giving the next something to stand on.

![Three steps, each unlocking the next: Find, Follow, Answer](/projects/two-way-communication/illus-strategy.png "Illustration · Each step gives the next one something to build on.")

First, make support easy to find (adoption). Second, give every case a page a developer could follow (engagement and retention). Third, let an assistant answer the routine questions before they ever became tickets (task success).

I was the only designer. Phase 1 took about three weeks to design, then a week of review and handoff.

## Step one: give support a front door | 04 · Finding it

The first problem was the simplest to say: a developer couldn't find support. I sketched two directions in low fidelity.

The first tucked support inside the avatar menu, beside Settings and Logout. The second put it in the top navigation as a mega menu.

::: decision Where support lives
![Option A: support inside the avatar menu](/projects/two-way-communication/option-avatar-menu.png "Option A · Support inside the avatar menu, beside Settings and Logout. Name replaced.")
![Option B: a mega menu in the top navigation](/projects/two-way-communication/mega-menu.png "Option B, chosen · A mega menu. For the marketplace, My Cases comes first.")
Options | Inside the avatar menu, beside Settings and Logout · A mega menu in the top navigation
Chose | The mega menu
Because | It shows every option at a glance, and gets a developer to the forum, a ticket or the docs from one place. I walked both through with engineering and the PM, and most of the room preferred it.
:::

Engineering and the PM aligned on the mega menu. Support finally had a place of its own.

## Step two: make a case something you can follow | 05 · Following it

Finding support was only half of it. The deeper trouble was what happened after a developer pressed send. I couldn't fix that by polishing a form. I had to change what a case was.

::: key-decision How a developer follows a case
Options | A form, then everything over email · A case page in the console, with a thread and a status
Chose | A case page, written as a thread
Because | Developers asked for an email-like thread, and seeing their own cases removed the reason to raise a second ticket. Duplicates dropped.
:::

So the whole journey moved into the console. A developer sends a case, gets a confirmation with a case ID, and lands on a case page where they can follow up or re-open it.

![The new journey: everything happens in the console](/projects/two-way-communication/illus-flow-after.png "The new journey · Highlighted steps are new pages.")

The form came first. Instead of a marketplace picked from a list for all of Amazon, a developer chose a category, then a topic, picked their app from a searchable list, and got prompts for the things support asks first.

![The case form with category, topic and related apps selected](/projects/two-way-communication/related-apps.png#3/4 "The form · Category, topic, related apps and guided description. Example data.")

Then the case list. Developers could finally see their own cases, with search, sort and filter, and a status that says whose move it is: open, pending support action, pending developer action or resolved.

![The case list with search, filters and status](/projects/two-way-communication/case-list.png "The case list · Example data.")

![The status model: open, pending support action, pending developer action and resolved](/projects/two-way-communication/illus-status.png "Illustration · The status says whose move it is.")

Then the case itself, written as a thread, because that is what developers had asked for. The conversation and the case details sit in one view, with the reply box below. A reply could no longer go unseen, and there was no reason left to raise a second ticket.

![The case page: conversation beside case details](/projects/two-way-communication/case-thread.png "The case page · Example data.")

Last, I brought cases to where developers already worked. Each app got a Communications panel with an unread count, so replies stopped arriving in an inbox away from the app they were about.

![An app's Communications page with two tabs and unread counts](/projects/two-way-communication/app-communications.png "The inbox · Example data.")

## The people on the other side of the form | 06 · The teams

A case system has two ends. The developer was one. The other was DART and ASQS, who had to work in the same case.

![The developer and the internal teams share one case](/projects/two-way-communication/illus-teams.png "Illustration · One case, shared by the developer and the teams behind the form.")

A case could now start in two places: a developer asking for help, or ASQS asking a developer for a document. Both land in the same case, and every question and reply stays on it.

![What changed for DART, ASQS and the partner managers](/projects/two-way-communication/illus-teams-change.png "Illustration · What changed for each team.")

Three separate flows became one.

![One case moving between the developer, DART and ASQS](/projects/two-way-communication/illus-flow-combined.png "User flow · One case moves between the developer, DART and ASQS. It replaces three separate flows.")

The step-by-step flows for a document request and a help request are in the appendix.

## Then the numbers came in | 07 · The result of Phase 1

Phase 1 launched, and I measured what mattered: tickets reaching support, and how many were duplicates, against the support team's baseline.

Tickets fell by about 47%. Duplicates dropped too, which was the point. Developers could see their own cases, so they stopped raising new ones.

That was the moment the story changed. If a thread and a status could remove the reason for a second ticket, the same foundation could remove the reason for a first one.

## Step three: answer before it becomes a ticket | 08 · Answering first

The plan had put the AI assistant in Phase 3. Once Phase 1 launched, the North Star was picked up next, as Phase 2.

::: decision When to build the assistant
Options | Phase 3, as the plan placed it · Phase 2, straight after Phase 1
Chose | Phase 2
Because | Phase 1 built the case pages, so the assistant had somewhere to hand off to. Once Phase 1 launched, the North Star was picked up next.
:::

An assistant is only safe to ship when it can fail gracefully. Phase 1 had built exactly that: a place for a failed answer to land. So the assistant could answer first, and when it couldn't, it would hand off to a case.

With the MarTech team, I defined three behaviours: answer, never dead-end, escalate. Answers come from documentation we already had.

![Three behaviours: answer, never dead-end, escalate](/projects/two-way-communication/illus-assistant-logic.png "Illustration · What I defined with the MarTech team, so answers come from documentation we already had.")

The North Star was chat from anywhere. A developer asks first, and only if the chat cannot resolve it does it become a case, linked to its case page.

![The North Star flow: chat first, then a case if it is needed](/projects/two-way-communication/illus-flow-northstar.png "The North Star flow · Phase 1 built the place where the handoff lands.")

The handoff was the part I cared most about. A chat that can't answer must never leave a developer at a dead end, so with no answer found, it opens a case, gives its ID and links to it.

![Chat frames: a question, then a handoff to a case](/projects/two-way-communication/chat-widget.png "The handoff · With no answer found, the chat opens a case and links to it. Example data.")

It opens as a panel in the corner, over the console, so a developer can ask from the page where the problem happened.

![The assistant open on the app list](/projects/two-way-communication/devassistant-panel.png "The panel · It opens over the console.")

And it expands into a full view with a chat history, where answers carry numbered references to the documentation.

![The expanded assistant with a cited answer](/projects/two-way-communication/devassistant-full.png "The expanded view · A step-by-step answer with references to the documentation.")

## About 87% fewer tickets, and turnaround roughly halved | 09 · The outcome

Against the same baseline for both phases, I measured tickets reaching support and how many were duplicates.

![Tickets remaining for every 100 at the baseline: 100, about 53 after Phase 1, about 13 after Phase 2](/projects/two-way-communication/illus-dots-impact.png "Illustration · Tickets remaining against the baseline.")

::: rows
Task success | About 47% fewer tickets after Phase 1, and about 87% fewer after Phase 2. Turnaround roughly halved, and the tickets that still reach support are mostly the critical ones.
Retention | Duplicates dropped, because developers could see their own cases and had no reason to raise a second one. I have no re-open rate yet.
:::

Fewer tickets only counts if developers were helped. I have no satisfaction results to show that, and I would rather say so than imply it.

## What I took from it | 10 · Reflection

Most of the drop came from removing the reason for a second ticket, not from a better form.

1. **Sequence by dependency.** Finding first gave the case pages somewhere to be reached from. The case system gave the assistant somewhere to hand off to.
2. **Change the model.** From "submit and wait" to "open a thread".
3. **Structure carries the work.** Inside a design system I did not own, my leverage was what is shown, in what order, and whose move it is.
4. **Measure the rest of HEART next.** Satisfaction after an assistant answer, usage of the case thread and panel, drop-off on the longer form, and how often resolved cases are re-opened.

## Team flows, benchmark, user stories and form | Appendix

**Internal team flows.** A case can start with ASQS asking for a document, or with a developer asking for help.

**When ASQS needs a document.** Before, a developer with a question about the request had to raise a new case through the Contact Us form. The category they picked decided whether it reached ASQS directly or went through DART first. Now ASQS opens the case itself, and every question and reply stays on it.

![Before: a question about a document request meant a new Contact Us case, routed by category](/projects/two-way-communication/illus-flow-asqs-before.png "User flow · Before. A question about the request meant a new case.")

![After: ASQS opens the case, and questions and replies stay on it](/projects/two-way-communication/illus-flow-asqs-after.png "User flow · After. The case does the talking. Dark steps are new.")

**When a developer needs help.** Prompted links come first. A developer who still needs help opens one case in the console, and DART answers, triages and follows up on that same case until it is resolved.

![After: prompted links first, then one case that DART answers and updates](/projects/two-way-communication/illus-flow-dart.png "User flow · After. Prompted links first, then one case. Dark steps are new.")

**Benchmark detail.** What the Google Play Console benchmark and the plan settled.

![Google Play Console's contact page suggesting resources before a case is submitted](/projects/two-way-communication/benchmark-google-play.png "Benchmark · Google Play Console. Suggested resources appear before a case is submitted.")

::: rows
Articles first | Links to documentation before a case is raised, and later an assistant that answers from them.
Tracking | A case page with a status and a history in one place.
One thread | Developers asked for an email-like thread, which the case page became.
Back end | Four case tools were compared.
:::

**The plan as written.** Product management wrote it in late 2023.

::: rows
Planned Phase 1 | The case tool for unmanaged developers, rolled out to a random share first, starting at 20%, with DART and ASQS using it. A two-way door, easy to reverse.
Planned Phase 2 | Managed partners and partner managers move onto the same tool.
Planned Phase 3 | Trend analysis, inline help, a generative-AI assistant, a resolution time and simpler navigation.
What followed | Phase 1 delivered case management and help navigation. Phase 2 delivered the assistant, which the plan had placed in Phase 3.
:::

![The plan placed the assistant in Phase 3, and it was delivered in Phase 2](/projects/two-way-communication/illus-plan.png "Illustration · The plan, and what followed.")

**User stories.** Fourteen, with priorities. P0 made up the first release.

![Fourteen user stories ranked by priority: six P0, seven P1 and one P2](/projects/two-way-communication/illus-stories.png "Illustration · The fourteen user stories by priority.")

::: rows
P0 · Create a case | Submit with an app, a category and sub-category, a description under 4,000 characters and an attachment up to 5 MB. Bad files are rejected with a clear error.
P0 · See the status | Open, pending support action, pending developer action or resolved.
P0 · Reply | Follow up from the console, and by email once acknowledged. The reply lands on the same case.
P0 · DART | View, respond to and triage queries from the backend tool.
P0 · ASQS, reply | View and reply to assigned cases from the backend tool.
P0 · ASQS, documents | Open a case, on the case tool or the internal approvals portal, with the status pending developer action. The conversation stays on the case tool.
P1 · Pick my app | Choose from a searchable drop-down, or type to find it.
P1 · Re-open | Re-open a resolved case, which notifies the team. The case ID stays the same.
P1 · Get notified | A status change shows in the console's notification area.
P1 · Managed partners | A managed developer creates and tracks a case on the same portal.
P1 · Documentation links | After a category or description, relevant links appear. If there are none, none show.
P1 · Partner managers, see all | See everything about a managed partner's case in one place.
P1 · Partner managers, access | Limit access to a managed partner's data to their own assignees.
P2 · Resolution time | See an estimated time to resolution, updated if the case runs late.
:::

**Case form structure.** Category, then topic, then only the fields that topic needs. Every combination keeps a subject and a description.

![The form: category, then topic, then only the fields that topic needs](/projects/two-way-communication/illus-form.png "Illustration · How the form is structured.")

::: rows
Appstore | App submission and update, test results, content policy, payment and tax, huddle, feedback, leaderboards
Appstore on Windows | Submission inquiries, test results, device compatibility, content policy, developer portal, feedback
Developer account | Administration, signup and contract, developer portal, login, feedback
GameOn | Program inquiry, featuring, user behaviour, reporting a post, removing a game
:::

::: rows
Submission and update | App name, ID or package, mandatory. Current app status as a drop-down. A description with prompts.
Test results, content policy | App name, mandatory. Devices as a multi-select, mandatory for content policy.
Payment and tax | A payment number, optional. Prompts for the amount, date and marketplace.
Developer portal | The error message, a timestamp and the steps to reproduce, all mandatory.
Account topics | Which program, mandatory. A login email for login issues.
Feedback, huddle, GameOn | No extra fields. A subject and a description only.
:::

![The support form with a View my cases prompt above the fields](/projects/two-way-communication/case-creation.png#3/4 "The form · A subject line, optional sharing, and a route to existing cases.")
![Category chosen, topic list open](/projects/two-way-communication/category-topic.png#3/4 "The form · Category, then topic. The topic list depends on the product area.")

::: rows
The app field | Names are not unique, IDs are, and package names are. So it became a searchable multi-select showing the name with its package name, with an Others option.
Backend-only fields | The current app status and release ID are needed by the team but hidden from the developer, so the team can spot a status mismatch.
Name, ID, package | One field, because they are three ways of naming the same thing.
Marketplace | Free text, because marketplaces differ and a case can span several.
Payment topics | Not split into three, as that would not map to anything in the back-end tool.
Device on content policy | Not device-specific, but the content-quality team needs it for tracking.
:::
