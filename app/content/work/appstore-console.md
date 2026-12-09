## A launch was coming, and the console could only handle one version at a time | 01 · Situation

> “They submit a TV build and it’s in review. In the meantime they want to send a tablet build. Currently, they are unable to.”
> — Feedback summarised in the requirements, from two large streaming partners

Amazon's marketplace was getting ready to launch a new device with a new operating system, alongside its TV and tablet lines. There was a catch, and it sat in the packages. Apps built for the other devices could not run on the new one, and the new one's could not run on theirs.

Developers would have to ship to more than one device. The console they would do it in had never been built for that. It treated an app as one thing with one submission. Once a version went into review, nothing else could go out, and that included test builds. A review took about seven days.

![One version in review, with the TV, new-OS and test builds waiting behind it](/projects/appstore-console/illus-queue.png "Illustration · One version in review held up everything behind it.")

So developers who wanted to reach a second device had to pick a compromise, and none of them was a good one.

![Three ways to ship to a second device, each with a cost](/projects/appstore-console/illus-options.png "Illustration · Every option was a compromise.")

::: rows
The stake | The project blocked the new device's launch, targeted for Q2 2025, and its results went to senior leadership.
The cost | The marketplace ended up about two weeks behind the same apps on other mobile platforms.
:::

This is the console at the time, one screen after another:

![Step 1 of the old console: upload your app file](/projects/appstore-console/before-1-upload.png "Before · Step 1 of 4. The upload step also held the title, category, languages and support contact.")
![Step 2 of the old console: target your app](/projects/appstore-console/p1-step2.png#3/4 "Before · Step 2 of 4. Devices, availability, audience, rating and privacy on one long page.")
![Step 3 of the old console: store details](/projects/appstore-console/before-3-details.png "Before · Step 3 of 4. Store copy lived in the same flow as the release.")
![Step 3 of the old console: device-specific store assets](/projects/appstore-console/before-3-assets.png "Before · Step 3 of 4. Change a screenshot and you were inside the release flow.")

Put together, it was a straight line, from a new build to publish, with a week of waiting in the middle.

![The old flow: create, upload, wait about 7 days, publish, and only then start the next](/projects/appstore-console/illus-flow-before.png "User flow · Before. A straight line, built for one live version at a time.")

## I was handed a one-line brief, and I wanted to check it first | 02 · Task

I was the lead designer for app submissions, in a team of about twelve across product, program management, design management, engineering, QA, research and support.

The brief was short. The PM had written the requirements, and at the centre of them was one request: allow parallel binary uploads. It was a reasonable request. I went through it with the PM, and before I designed anything, I asked for research to be pulled in.

I saw my job in two parts. Ship what the launch needed, on time. And make sure that what we shipped was the right thing, and not only the thing that was asked for.

Before the research began, I read the old screens closely. Six structural problems showed up before I had spoken to a single developer:

1. **Names didn't match contents.** "Upload your app file" also held the title, SKU, category, languages and support contact.
2. **Optional and mandatory at once.** Steps could be done in any order, yet device selection was blocked until a file was uploaded.
3. **One step, unrelated decisions.** Devices follow the binary. Availability, audience, rating and privacy are about the app, with different owners.
4. **One pass per version.** Every field sat in one submission, so metadata could never differ between binaries.
5. **Testing outside the flow.** Testing, in-app items and promotions sat apart in the sidebar.
6. **No release decisions.** Timing arrived last, and staged roll-out was nowhere in the path.

Several of these had nothing to do with uploading. If parallel upload was only the first symptom, I wanted to know what the developers saw as the problem.

## I asked developers before I drew anything, and two answers weren't about uploading | 03 · Action · Research

I sat with the research team to shape the questions, the structure and the methods. The study ran for two weeks with seven strategic partners, the developers who account for a large share of the platform's revenue. It combined card sorting, interviews and survey questions.

We also had what developers had already told us. Four interviews and a survey of 39 developers had found the console well liked for its simple UI, and disliked for slow review, vague rejections and testing that waited on review.

> “I would like it if the processing/review time for Live App Testing were shorter, or if there were an internal testing track that bypassed the review process.”
> — A developer, in the earlier survey

Three findings fit the brief. Developers waited on a review before they could submit their other bundles. A review took about seven days. Partners fell about two weeks behind their own releases elsewhere. That was the parallel upload problem, and the brief had seen it correctly.

The other two did not fit. Test builds were blocked by production review. And staged roll-out was hard to find, and hard to operate.

![Five findings: three about parallel upload, two about how releasing is modelled](/projects/appstore-console/illus-findings.png "Illustration · Findings 4 and 5 had nothing to do with binaries.")

> “The more flexibility we have to control who gets the update is better.”
> — A developer, in the staged roll-out survey

::: rows
Staged roll-out survey | About 130 developers, asked what they wanted from staged roll-out.
Earlier research | 72% rated satisfaction 4 or higher out of 5, and 23% rated it 3.
The counterweight | Many developers release on larger platforms first and treat that as their safety check, so the goal was clarity rather than more controls.
Card sort | Most partners already knew a competing console's structure and were comfortable in it.
:::

> “It would be great if the UI was more in line with [the other major store].”
> — A developer, in the earlier survey

The card sort told me one more thing. Partners knew another console's structure well. Whatever I proposed would be easier to adopt if it moved toward what they already trusted, and not toward a model they had to learn.

Those last two findings changed what I thought the project was.

## The brief asked for a bigger upload button, and the problem was the model | 04 · Action · Strategy

The brief said "allow parallel uploads". The research said the whole flow assumed one version at a time. If I added parallel upload to it, metadata, status, roll-out and testing would each break the moment a second version existed. We would ship the feature and keep the problem.

So there was a real choice to make.

::: key-decision Add parallel upload, or restructure
Options | Add parallel upload to the existing flow · Separate the app from its releases
Chose | Separate the app from its releases
Because | Metadata, status, roll-out and testing each broke as soon as a second version existed. Availability, privacy and content rating are set once and shared; binary, devices, notes, roll-out and date belong to a release.
:::

![The structural change: one linear submission became shared app setup plus independent release tracks](/projects/appstore-console/ia-before-after.png "The structural shift · App setup is set once and shared. Each release lives in a lane of its own.")

Then I had to persuade people. I took the findings to the PM and to leadership and made the case that this was a workflow whose architecture could not support what developers needed, and that a parallel upload bolted on would not fix it.

Engineering pushed back, and they had a point. A full restructure meant large back-end changes and a longer timeline, and the launch could not wait. The objection was fair. It did not mean giving up the restructure. It meant putting it in order.

::: decision How to sequence it
Options | One larger project · Three phases, in dependency order
Chose | Three phases
Because | The launch blocker could ship first. Engineering pushed back on a full restructure, since it meant large back-end changes and a longer timeline. The objection was fair, so Phase 2 got a lighter change the existing back end could carry, and the deeper shift moved to Phase 3.
:::

![Three phases: unblock, re-architect, rebuild](/projects/appstore-console/illus-phases.png "Illustration · Each phase stands on its own and sets up the next.")

The plan was better for the pushback. Each phase would stand on its own, and each would set up the next.

## Phase 1: the launch first, with a lane for each operating system | 05 · Action · Phase 1

The first phase had one job: get the new operating system out from behind the existing one. I designed one release track per operating system, under a new navigation that separates app setup from releases.

![Two lanes side by side: one live at 100%, one in review](/projects/appstore-console/illus-lanes.png "Illustration · Each operating system gets a lane of its own.")

The requirements had described a track for each device type. For the first release I chose differently, and the reason was practical.

::: decision What a lane is
Options | A track per device type, as the requirements described · A track per operating system
Chose | A track per operating system, with devices chosen inside each release
Because | Packages for different operating systems are incompatible, so the lanes can never collide, and reviewers could absorb them at launch. Tracks per device type followed in Phase 2.
:::

The rest of the phase was a series of small decisions, each answering something I had seen in the old console.

### Group the console by the jobs developers do
Testing, in-app items and promotions used to sit apart in the sidebar, outside the four steps. I grouped navigation around what developers are trying to do: Publish, Monetize, Test and Services. Under Publish, App setup and Release tracks sit side by side.

![App setup and Release tracks in the new navigation](/projects/appstore-console/p1-after-1-nav.png "Phase 1 · App setup and Release tracks sit side by side under Publish.")

### Give every platform its own way in
Nothing could go out while a version was in review. So each lane has its own Create a release action, and starting one platform's release never waits on another. For the first time, one lane could be live at 100% while another was in review.

![Two empty lanes, each with its own Create a release action](/projects/appstore-console/p1-after-2-tracks.png "Phase 1 · One lane per OS, each with its own action.")
![Release tracks: one lane is live at 100% while another is in review](/projects/appstore-console/p1-after-3-versions.png "Phase 1 · One lane live at 100% while another is in review, impossible before.")

### Make roll-out visible, not a feature to hunt for
Partners could not find staged roll-out. I made it a column in the release table, with a percentage for every release. A setting would still need discovering. A column is seen every time a developer looks at their releases.

### Say the rule once, and explain it
The old flow had told developers that steps were optional and mandatory at once. I stated the rule once, where it matters. A release can start any time, but Submit waits until app setup is done, with the reason beside it.

![Set up the app once, create a release in the lane, submit with a roll-out, then review and live](/projects/appstore-console/illus-flow-release.png "User flow · After, Phase 1. Green steps are new.")

![The release page with app setup incomplete, and a banner explaining the rule](/projects/appstore-console/p1-deps-banner.png "Phase 1 · The rule is stated once: releases can't publish until app setup is done.")
![The binary uploading inside an OS lane](/projects/appstore-console/p1-upload-progress.png "Phase 1 · The file uploads inside its lane, with progress shown.")
![An uploaded file as a card, with devices chosen per file](/projects/appstore-console/p1-file-card.png#3/4 "Phase 1 · The file becomes a card with its own actions, and devices are chosen per file.")
![A release that cannot be submitted until app setup is complete](/projects/appstore-console/p1-release-blocked.png "Phase 1 · Submit waits, and the reason sits beside the disabled button.")
![The staged roll-out dialog, from 1% to a full release](/projects/appstore-console/p1-rollout-dialog.png "Phase 1 · Roll-out is chosen when submitting: 1%, 5%, 10%, 50% or a full release.")

## Phase 2: finishing what shipping on time had left open | 06 · Action · Phase 2

Shipping on time had come at a price. Phase 1 left four known gaps. Phase 2 was where they were closed. The track became an object that owns its store listing, releases and history, and the longer forms that followed got guidance.

![Four gaps left at launch, and the two outcomes Phase 2 set out to meet](/projects/appstore-console/illus-gaps.png "Illustration · Phase 1's gaps became Phase 2's agenda.")

### Turn a long form into a map
With a listing for each track and region, the forms were going to grow long enough to get lost in. App setup now opens with a one-line explanation of its role. A section index on the right lists all nine sections and highlights the one in view, with field-level guidance and links to documentation.

![App setup with a section index on the right](/projects/appstore-console/p2-2-setup-intro.png "Phase 2 · A section index turns a long form into a map.")

### Let a track be combined or split
Every device in an operating system had shared one release pipeline. Now a developer chooses the OS, then the device types, as one combined track or a track for each. This is the device-level model the requirements had described from the start.

![Create a track: choose the OS, then device types, as one track or one per device type](/projects/appstore-console/illus-flow-track.png "User flow · After, Phase 2. Green steps are new.")

![Creating a release track](/projects/appstore-console/p2-3-create-track.png "Phase 2 · Choose an OS, then device types, as one combined track or a track for each.")
![A named release track](/projects/appstore-console/p2-4-track-page.png "Phase 2 · Store listing and first release are independent first steps inside each track.")

### Give every release its own page
Release notes used to live with the app, not with the version they described. A release now has a page with its title, notes by language, files, date and testing instructions in one place.

![Creating a release inside a track](/projects/appstore-console/p2-create-release.png "Phase 2 · Release title, notes by language, files, date and testing instructions in one place.")
![Each uploaded file lists the devices it supports](/projects/appstore-console/p2-devices-per-file.png "Phase 2 · Devices are chosen per file, shown as selected out of total for each family.")

### Let a track know its own state
There had been no release history to audit or troubleshoot. Each track now shows a summary, separate Releases and Store Listings tabs, and its release history.

![The track with its release summary, the release in review and its history](/projects/appstore-console/p2-track-state.png "Phase 2 · A summary, Releases and Store Listings tabs, and release history.")

### Put staged roll-out where developers look
Staged roll-out was still hard to find. A banner on the app list now explains it in a sentence and says when it's available.

![A banner on the app list introducing staged roll-out](/projects/appstore-console/p2-rollout-banner.png "Phase 2 · A banner on the app list explains staged roll-out and when it's available.")

## All through it, I was designing for someone I would never meet | 07 · Action · Reviewers

Every lane I opened was one more thing a reviewer had to read. Parallel submissions multiply what a reviewer has to look at, and if I ignored that, the console would be fast for developers and slow everywhere else.

The reviewers' tool was a separate product, and I did not design it. But its needs shaped my design. This is what the new model would ask of it.

::: rows
Visibility | How many tracks are active, and which device types they target.
Order | First in, first out across a developer's tracks, so no track is starved.
Results | Shared back to the developer with clear next steps.
Checklists | Specific to each device and OS, so attention goes where the risk is.
At launch | This is why the first lanes followed OS boundaries, where packages can never collide.
:::

## Phase 3: the console I would build next | 08 · Action · Phase 3

The last phase was the deeper shift that Phase 2 had left for later. It was a complete overhaul of the developer platform: new structure, new guidance and a new design system matched to Amazon's devices. The new structure is organised by jobs: Dashboard, Release, Testing, Monetization and Monitoring.

This work was still in progress when I left, so it is shown as design, not as shipped, with sample data throughout. More screens are in the appendix.

![The Phase 3 dashboard](/projects/appstore-console/p3-dashboard.png "Phase 3 · The dashboard answers what to do next. Design in progress.")

## A seven-day wait became two, and the launch went ahead | 09 · Result

Phases 1 and 2 shipped in Q2 2025, in time for the new-OS device launch the project had been blocking.

The wait fell, and it fell gradually, not overnight. It went from about 7 days to about 2.

![Review wait in days: about 7 before, about 2 after](/projects/appstore-console/illus-impact.png "Illustration · Review wait, falling gradually after Phases 1 and 2.")

For developers, it meant this:

1. **Strategic partners could submit several binaries at once,** or while another was in review, and match their timing on other platforms.
2. **Partners found the flow quicker to learn,** because it matched console conventions they already knew.
3. **The same abilities went to smaller developers,** not only strategic partners.

And the console itself changed shape:

::: rows
Before · one at a time | After · independent submissions per OS, in parallel
Before · four steps in order | After · two places, store details and the production release
Before · store content tied to the release | After · each edited on its own
Before · staged roll-out hard to find | After · partial or full release chosen up front
:::

Partner feedback is paraphrased from my account of the response, not quoted.

## What I'd carry into the next project | 10 · Reflection

1. **Treat the brief as a hypothesis.** "Allow parallel uploads" was a reasonable request and the wrong problem. Ask what model a feature assumes before designing it.
2. **Every capability has a second user.** The reviewer's needs set how many lanes were reasonable at launch.
3. **Let constraints shape the sequence.** Engineering's objection produced a better plan: ship what the back end can carry, hold the deeper shift.
4. **Familiar beats novel.** Designing toward conventions developers trusted cut the learning curve.
5. **Design for the rest too.** Research focused on the largest partners, so progressive disclosure and a non-linear first-time flow kept the console usable for a solo developer.

## Personas, Phase 3 screens, flows and the longer view | Appendix

**The people the requirements named.** Their names are fictional.

::: rows
Lead developer, streaming | Ships to TV, tablet and the new-OS TV from separate codebases. A tablet review delays the other two, and critical fixes wait on unrelated reviews.
Independent game developer | A small studio with limited resources, forced to choose which platform to update first.
Reviewer, internal | Reviews thousands of submissions a month, and struggles to track related submissions across platforms.
:::

**Research questions.** What the partner study set out to answer.

::: rows
Different apps | Do you submit different apps for TVs and tablets?
Features used | Which submission features do you use most often?
Usefulness | How useful are future release dates, staged roll-out and a simple submission flow?
The one to answer | Does the concept of parallel binary submission hold up?
:::

**Phase 3 explorations.** Design in progress, with sample data.

![The Phase 3 app dashboard: release, app vitals, monetization and KPI trends](/projects/appstore-console/p3-ex-dashboard.png "Phase 3 · An app at a glance. The roll-out column from Phase 1 is now a headline.")
![The Phase 3 general information form with a notifications panel](/projects/appstore-console/p3-ex-general.png "Phase 3 · Setup, with urgent work beside it.")
![The Phase 3 all apps view](/projects/appstore-console/p3-ex-allapps.png "Phase 3 · All apps in one place, with a pinned app summarised at the top.")

**First-time setup.** The flow maps organised a first-time developer's setup into four groups, with testing in parallel.

![Four setup groups, with early development testing in parallel](/projects/appstore-console/illus-flow-onboarding.png "Illustration · From the flow maps. Monetisation can be skipped, and Save and exit is always there.")

::: rows
Release controls | Publish immediately, on a fixed future date, or by hand after approval.
Testing | Choose what to test the build with and add testers by hand or by upload. A test release no longer waits on production review.
Locked until ready | Production release setup stays locked until mandatory information is complete.
:::

**What changed from the plan.** The requirements described tracks by device type, up to three per app. What launched organised tracks by operating system, with devices inside each release. Phase 2 delivered the device-level model.

**The longer view.** The requirements end with experiment tracks beside production, where developers could test store-listing or app changes against control groups and promote the winner with a staged roll-out. It was explicitly future work, and the reason the track model was worth getting right.
