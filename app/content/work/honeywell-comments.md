## Ananya has the data, and no place to discuss it | Meet Ananya

Honeywell's Executive Leadership Meeting Platform brings business, technology and commercial data into one place, so leaders can follow milestones, revenue targets and KPIs. It has views for executives, for GBE leaders and for offering leaders. Ananya is one of them: illustrative, a composite of the dashboard's users, not a real person. I kept her in mind through every decision.

![The Executive Leadership Meeting Platform overview, with KPI cards, a commercial scorecard and a release timeline](/projects/honeywell-comments/hero.png "The platform overview. Click to enlarge.")

![Ananya, a GBE leader using the Executive Leadership Meeting Platform](/projects/honeywell-comments/illus-persona.png "Persona · Ananya is illustrative.")

::: rows
Team | One designer (me), five developers, one program manager and two stakeholders.
Audience | C-suite executives, GBE leaders and offering leaders.
Her question | How can I see the offerings data for my specific GBEs?
:::

## Users kept leaving the product to talk | The challenge

In June 2023, our Vice President of Transformation, Jeffrey Ulrich, gave me a brief: help users add comments on each page, and make them more engaging. I assumed adding comments would be simple. I was wrong.

Months earlier, we had noticed users struggling to communicate inside the application, often falling back on email and chat threads. The ERP application holds a vast amount of data, and the existing comment feature said too little to be useful. We had introduced categorised comments, but there was still no good way to attach a comment to a widget.

![Three problems: users went to email and chat, comments carried too little detail, and a comment couldn't point at a widget](/projects/honeywell-comments/illus-problems.png "Illustration · Comments existed, but people still left the product to talk.")

## Where should the widget go? | Framing it

I started with two questions: where to surface the widget in a comment, and how to structure the layout. Adding a step just to pick a widget name would be hard for users to figure out, so I decided to put the widget in the comment section itself. Every comment about a widget stays in one place.

Competitors usually merged a rich text editor with categories, and many used filters to tell unread and resolved comments apart. I mapped the user pathways against those patterns before exploring designs.

## UX and content strategy were harder than UI | Exploring

The hard questions weren't visual. Should a comment show its widget name, and how much information is too much? I tried user names, headshots, widget names, tags and filters. The design also had to stay flexible for widget elements, user details, status and content we might add later.

Most of what I read covered comment structure and reply formats, and ignored comments at the widget and element level, which was the part we needed. And site infrastructure meant advanced filters and topic tags couldn't ship at launch, because the data needed extensive clean-up first.

![Comment design frames across versions 3, 4 and 5, and the My Comments space](/projects/honeywell-comments/iterations.png "Comment frames across versions 3 to 5, and My Comments. Click to enlarge.")

## We failed the first usability test | Testing

I settled on a header dropdown to separate comments by widget, a common pattern. I still wasn't sure users would understand the dropdown, or that its labels would tell them what they'd find. So I tested it: I built scenarios around the essential tasks, ran them on the live, fully working build, and ran an unmoderated usability test on UserTesting.com. We also ran bi-weekly training sessions in the platform's early days, with materials covering every part of it.

The results were disappointing. Testers understood what widget comments were for, but couldn't use them without effort. Many added their comments in the general section instead. They did predict correctly how to add a comment and where it would appear. They couldn't predict that comments could belong to a widget.

## Four changes, one for each thing we learned | The redesign

I explored other apps with comment features and reverse-engineered them to find flaws and hidden issues. Then I made four changes.

![Four changes: widget as the starting point, a flat view, keeping what matters, and a personal view](/projects/honeywell-comments/illus-decisions.png "Illustration · Four changes that answered what the test showed.")

::: decision Threaded or flat comments
Options | A threaded view, with replies nested under each comment · A flat view, with the number of responses shown on each comment
Chose | A flat view
Because | Reading lots of nested responses is overwhelming and crowds the panel. I kept user names, responses and timestamps, and reduced less important elements like headshots.
:::

1. **The widget is the starting point.** An icon on each widget tells users a comment can be added there, and a widget picker when adding a comment makes sure it gets attached.
2. **Flat, not threaded.** It avoids crowding the comment section, and each comment shows how many replies it has.
3. **Only what matters.** The layout leans on names, responses and timestamps.
4. **A space of her own.** Users switch between all comments and a personal view of only their own, so Ananya can always see where she has commented and never miss an important one.

## Nine of ten testers finished the task | The result

![The first test failed, then 9 of 10 testers completed the task](/projects/honeywell-comments/illus-test.png "Illustration · The first test failed. The second one didn't.")

Despite the earlier training and resources, I tested again on the live build. This time 9 out of 10 testers completed the task, a sign the design had become intuitive.

After launch, users from different verticals and business units, including Honeywell's HCE division, were onboarded. A milestone followed when Honeywell's CEO team piloted the application and began folding it into several workflows.

![Usability 90%, up 36%. User engagement 72%, up 52%. CSAT 8.6, up 3.2](/projects/honeywell-comments/illus-results.png "Illustration · Easier to use, used more, and liked more.")

> “Praveenkumar did an outstanding job designing the UI for internal dashboards and tools used for running our $1.6B business. He had a great vision and a great relationship with the developers on the team. He was able to quickly understand the use case and create a design for the key personas, then iterate with the developers to quickly bring it to life.”
> — Jeffrey Ulrich, VP of Transformation, Honeywell

## Failing early was the useful part | Takeaways

1. **Test before you trust the pattern.** A familiar dropdown still failed with real users, and the failure pointed to the fix.
2. **Put the context where the conversation happens.** Tying a comment to its widget kept people in the product instead of sending them to email.
3. **Show less.** A flat view with names, replies and timestamps beat a fuller, more crowded one.
