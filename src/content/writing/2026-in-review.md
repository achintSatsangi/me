---
title: "2026 in review: AI frustrated me first, then surprised me"
description: "Four months on paternity leave, and still my busiest year in three. How 2026 differed from 2024 and 2025, and the change in July that explains most of it."
tldr: "2026 should have been my quietest year: four months of paternity leave. Instead I opened more pull requests per working month than in 2024 or 2025, and pushed about 200 commits to my personal GitHub against 4 the year before. My read is that most of the difference comes from one change in July: using AI halfway had frustrated me, so I went all in, and that surprised me. Here is the comparison, what May and June looked like before that change, and the setup that made going all in work."
date: 2026-12-31
cover: images/writing/i-stopped-using-ai-halfway-cover-light.webp
coverDark: images/writing/i-stopped-using-ai-halfway-cover-dark.webp
ogImage: images/writing/i-stopped-using-ai-halfway-og.png
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7544374022692577280/
---

2026 should have been my quietest year in a while. From February to May I was home with the kids on paternity leave: no code, no posts, no pull requests. Here is how it compares with the two years before.

<figure class="viz viz-bars" data-testid="viz-hobby-commits">
<div class="viz-bars-plot" aria-hidden="true">
<div class="viz-col" style="--i:0;--v:0.1"><span class="viz-value">~20</span><span class="viz-fill"></span><span class="viz-year">2024</span></div>
<div class="viz-col" style="--i:1;--v:0.02"><span class="viz-value">~4</span><span class="viz-fill"></span><span class="viz-year">2025</span></div>
<div class="viz-col viz-col-now" style="--i:2;--v:1"><span class="viz-value">~200</span><span class="viz-fill"></span><span class="viz-year">2026</span></div>
</div>
<figcaption>Commits pushed to my personal GitHub per year: about 20 in 2024, about 4 in 2025, about 200 in 2026.</figcaption>
</figure>

| | 2024 | 2025 | 2026 |
|---|---|---|---|
| Months at work | 12 | 12 | about 8 |
| Pull requests opened at work | 109 | 133 | 128 |
| Pull requests per working month | ~9 | ~11 | ~16 |
| Pull requests reviewed for others | 29 | 31 | 43 |
| Commits pushed to personal GitHub | ~20 | ~4 | ~200 |
| LinkedIn posts | 12 | 16 | 30+ |

Every number comes from my own data: GitHub, my repos and the LinkedIn export. None of it measures value; a commit can be one line. But in eight months at work I opened about as many pull requests as in all of 2025, reviewed more than in either year before, and wrote more at home than in the two previous years combined. Every one of those LinkedIn posts went out from July on.

## 2025: busy at work, quiet everywhere else

Four commits pushed to my personal GitHub in a whole year, down from about 20 in 2024. I'd have guessed more. 2025 was a full year at work, two small app experiments at home, and most of my writing energy going into two opinion pieces for ThePrint. I read and reacted a lot on LinkedIn and posted little. I consumed in public and built in private, and not much of the latter either.

So what changed in 2026? The tools were already there in 2025; I'd been using AI since late 2022, and inside IntelliJ through 2025. What changed was how I used them, in July. Before that came two months of doing it badly.

<figure class="viz viz-timeline" data-testid="viz-timeline-2026">
<div class="viz-steps" aria-hidden="true">
<div class="viz-seg viz-seg-before" style="--i:0"><span class="viz-seg-bar"></span><span class="viz-seg-when">Jan</span><span class="viz-seg-what">At work</span></div>
<div class="viz-seg viz-seg-before" style="--i:1"><span class="viz-seg-bar"></span><span class="viz-seg-when">Feb to May</span><span class="viz-seg-what">Paternity leave</span></div>
<div class="viz-seg viz-seg-half" style="--i:2"><span class="viz-seg-bar"></span><span class="viz-seg-when">May to Jun</span><span class="viz-seg-what">Using AI halfway</span></div>
<div class="viz-seg viz-seg-after" style="--i:3"><span class="viz-seg-bar"></span><span class="viz-seg-when">Jul</span><span class="viz-seg-what">FIFA bracket, all in</span></div>
<div class="viz-seg viz-seg-after" style="--i:4"><span class="viz-seg-bar"></span><span class="viz-seg-when">Late Aug</span><span class="viz-seg-what">Thinking profile and mistakes register</span></div>
<div class="viz-seg viz-seg-after" style="--i:5"><span class="viz-seg-bar"></span><span class="viz-seg-when">Sep to Dec</span><span class="viz-seg-what">The setup grows</span></div>
</div>
<figcaption>2026 in six steps, not to scale: January at work, February to May on paternity leave, May and June using AI halfway, July the FIFA bracket and going all in, late August the thinking profile and the mistakes register, September to December the setup grows.</figcaption>
</figure>

## May and June: using AI halfway

In May I came back to work and started using AI properly. For about two months, it made my work worse.

Not in a dramatic way. In small ways my colleagues had to absorb. Slack messages that came out as walls of text, polished and long, where two lines would have done. Pull requests with long descriptions and more mistakes than I'd normally let through, because the code looked finished and I read it like it was.

It was frustrating. My skepticism about AI was high, and I was producing the evidence for it myself.

What I was doing in May and June is what I think most engineers do at first. Use it for a draft here, a function there. Paste the output where it lands. Keep my old way of working and bolt the tool onto the side.

The result is the worst of both. The AI writes fast and confidently, and nothing around it knows how I work: how short my messages are, what I check before a push, which shortcuts I'd never take. So every output needs a full human review, and when I'm busy that review gets thinner. That's where the slop came from. Not from the model being bad, from me using it halfway.

<figure class="illustration" data-testid="illustration-halfway">
<picture class="chart-light"><img src="/me/images/writing/i-stopped-using-ai-halfway-office-light.webp" width="2496" height="1664" loading="lazy" decoding="async" alt="Illustration of an open-plan office. A man at a laptop has a speech bubble that unrolls into a long paper scroll across the floor, over desks and chairs, while two colleagues carrying a coffee step over it."></picture>
<picture class="chart-dark"><img src="/me/images/writing/i-stopped-using-ai-halfway-office-dark.webp" width="2496" height="1664" loading="lazy" decoding="async" alt="Illustration of an open-plan office. A man at a laptop has a speech bubble that unrolls into a long paper scroll across the floor, over desks and chairs, while two colleagues carrying a coffee step over it."></picture>
</figure>

## July: the FIFA bracket

In July I built a small thing at home: a ranking experiment for the 2026 FIFA World Cup that turned into a [circular bracket](https://achintsatsangi.github.io/fifa-rankings/). People shared it, and it was seen more than 16,000 times on LinkedIn. That part was nice. The part that mattered was how I built it.

<figure class="illustration" data-testid="illustration-fifa">
<a href="https://achintsatsangi.github.io/fifa-rankings/"><img src="/me/images/writing/i-stopped-using-ai-halfway-fifa.webp" width="960" height="953" loading="lazy" decoding="async" alt="Screenshot of the FIFA World Cup 2026 bracket drawn as rings of team flags around a trophy, with Spain in colour as the winner and the knocked-out teams greyed out."></a>
<figcaption>The bracket, built at home in July. It is still live.</figcaption>
</figure>

On a personal project nobody reviews my pull requests and nobody reads my Slack messages, so I could let the agent do the whole job: plan, build, test, fix, and come back to me with decisions rather than drafts. It worked far better than I expected, and nobody else paid for it.

That's when it clicked. For me, agentic development worked when I went all in, and didn't when I went partly. So I went all in at work too: auto mode on, the agent doing whole tasks, and my own time moving to something I hadn't expected to spend it on. Every one of the personal commits in that table, and every one of those LinkedIn posts, came from July on.

<figure class="video" data-testid="video-dive">
<video muted loop playsinline controls preload="none" poster="/me/images/writing/i-stopped-using-ai-halfway-dive-poster.webp" width="1280" height="720" aria-label="Animation: a swimmer climbs out of a fjord onto a jetty, walks to the end and dives in.">
<source src="/me/video/i-stopped-using-ai-halfway-dive.webm" type="video/webm">
<source src="/me/video/i-stopped-using-ai-halfway-dive.mp4" type="video/mp4">
</video>
</figure>

## The setup took longer than the code

Going all in only works if the agent knows how you work and can't do the things you'd never do. That knowledge doesn't come with the tool. You write it down, and you keep correcting it.

<figure class="illustration" data-testid="illustration-scaffold">
<picture class="chart-light"><img src="/me/images/writing/i-stopped-using-ai-halfway-scaffold-light.webp" width="2496" height="1664" loading="lazy" decoding="async" alt="Illustration of a small stone tower standing inside a much taller blue scaffold, with one person at work on the upper platform. The scaffold is far bigger than the tower it supports."></picture>
<picture class="chart-dark"><img src="/me/images/writing/i-stopped-using-ai-halfway-scaffold-dark.webp" width="2496" height="1664" loading="lazy" decoding="async" alt="Illustration of a small stone tower standing inside a much taller blue scaffold, with one person at work on the upper platform. The scaffold is far bigger than the tower it supports."></picture>
</figure>

The baseline came from [Hatice Fidan](https://www.haticefidan.ai/) (on [LinkedIn](https://www.linkedin.com/in/haticefidan1/)). She shared Pippi, her own AI agent, and the method behind it, which she calls [Cognitive-First AI](https://www.haticefidan.ai/thelab/cognitive-first-ai). Two parts of it carry most of my setup today. A profile of how I think, not what I do, written from my answers to a set of questions; mine came from thirteen. And a correction loop: when the agent gets something wrong, don't just fix the output. Ask what was missing from the instructions that led to it, trace it to an assumption I never wrote down, and only then write the rule. Credit to her for both. I added a lot on top, but I started from her baseline, not from a blank file.

<figure class="viz viz-loop" data-testid="viz-correction-loop">
<div class="viz-loop-steps" aria-hidden="true">
<div class="viz-step" style="--i:0">A mistake</div>
<div class="viz-step" style="--i:1">What was missing from the instructions?</div>
<div class="viz-step" style="--i:2">The assumption I never wrote down</div>
<div class="viz-step" style="--i:3">A rule</div>
</div>
<figcaption>The correction loop: a mistake, then what was missing from the instructions, then the assumption I never wrote down, then a rule, and back to the start.</figcaption>
</figure>

From there the work was mostly maintenance. A register of the agent's mistakes, each with the rule it turned into. Guard rails on what it may do without asking. A health check of the setup every few weeks. The code it wrote this year felt like less of my time than keeping those three honest. That's the trade I made in July. I gave the agent more room, and in return I spend my time on what it's allowed to do with it.

## Two entries from the register

- **It read the exit code, not the build.** It ran a full build twice, saw exit code 0 and committed. The build had failed. The exit code came from a wrapper around the build, and the words "BUILD FAILURE" were in the output it had fetched. A stale server kept serving the old code, so nothing looked wrong until a cold restart brought the whole thing down. The build wasn't skipped. The result was misread. The rule now: read the output for failure markers and don't trust the wrapper's exit code.
- **It removed a safety net I didn't know I had.** When I create a branch myself, it has no upstream, so a plain `git push` fails loudly until I say where it goes. The agent created branches in a way that quietly set master as the upstream. I reviewed the code, typed `git push` like always, and the change went straight to master, skipping review. It happened twice. The agent didn't do anything on its own. It changed the conditions my own habit depended on, and neither of us noticed. The rule now: no upstream on new branches, and check it before handing a branch over.

Each one is an assumption about my world that I'd never written down, because I'd never had to explain it to anyone.

The halfway months were paid for by the people around me, so some of the first rules were about them. A colleague asked me, plainly, to keep my PR descriptions shorter. That became a cap of 15 lines. The walls of text in Slack became a voice file built from about a hundred of my own real messages, so drafts sound like me and not like a press release.

## Into 2027

2025 was the year I consumed in public and built in private. 2026 was the year I built, and put some of it where others can see it. For 2027 I'm keeping the setup and cutting the volume: one LinkedIn post a week worth saving, instead of two that fill a slot. More of the work from my day job written up where others can find it, not left in a chat with an agent.

And I'm keeping the register. It's the most useful file I wrote this year, and it's still growing.

If you've run an agent this way for longer than I have: what did you have to write down that you'd never had to explain to a person?
