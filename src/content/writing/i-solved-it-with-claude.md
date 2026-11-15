---
title: "I solved it with Claude. Nobody else will find it."
description: "Our alerts caught an outage and nobody saw them. My part of the fix happened in conversations with Claude, so the next engineer won't find how. Since launch, I've published zero fixes from work."
tldr: "We cut an alert channel from about 570 messages a week to 120, and my part of the digging lives in Claude sessions nobody else will see. Stack Overflow kept the whole conversation public; AI keeps it private, and only 1.2% of developers say they contribute more. Since my site went live I've published zero fixes from work. The next essay is one."
date: 2026-11-17
cover: images/writing/i-solved-it-with-claude-cover-light.webp
coverDark: images/writing/i-solved-it-with-claude-cover-dark.webp
ogImage: images/writing/i-solved-it-with-claude-og.png
---

On 1 July our alerts caught an outage on one of our sites, then resolved themselves within 20 minutes. Nobody reacted. We found out the next day. The channel carried hundreds of alert messages a week, about 570 on average that summer, and we had stopped reading it. By late September we had it down to about 120.

<figure class="chart" data-testid="chart-alerts-weekly">
<p class="chart-title">570 alerts a week down to 120.</p>
<picture class="chart-light"><source media="(max-width: 639px)" srcset="/me/images/charts/alerts-weekly-light-narrow.svg" width="280" height="421"><img src="/me/images/charts/alerts-weekly-light.svg" width="640" height="384" alt="Bar chart of alert messages per week in one team channel, from late June to September 2026. The week of an outage on 1 July had 1,267. Through the summer it averaged about 570 a week. After the alert fixes, the weeks of 21 and 28 September had 110 and 131, about 120 a week. The summer level was inflated by a move to a new alerting system."></picture>
<picture class="chart-dark"><source media="(max-width: 639px)" srcset="/me/images/charts/alerts-weekly-dark-narrow.svg" width="280" height="421"><img src="/me/images/charts/alerts-weekly-dark.svg" width="640" height="384" alt="Bar chart of alert messages per week in one team channel, from late June to September 2026. The week of an outage on 1 July had 1,267. Through the summer it averaged about 570 a week. After the alert fixes, the weeks of 21 and 28 September had 110 and 131, about 120 a week. The summer level was inflated by a move to a new alerting system."></picture>
</figure>

That was a team effort, and I gave an internal talk on it. My share of the digging happened in conversations with Claude: the questions, the dead ends and the moment the pattern showed up all sit in those sessions. The fixes sit in a private repo.

Another engineer will hit the same thing and go looking for an answer. They won't find ours.

## What Stack Overflow actually gave us

The answer was never the only thing on Stack Overflow. To get one, someone asked a question, got told it was unclear, clarified it, tried the first suggestion, and reported back that it didn't work. All of that was public. The next developer could see how the answer was reached, not only what it was, and could check it or correct it.

A lot of us learned that way: a five-year-old thread, someone with the same problem, someone else who wrote down the fix. That public library helped train the models we use now.

Now the whole conversation happens inside an AI context. The model gets the question, the context, the dead ends and the fix. Nobody else sees any of it.

AI is a great partner for solving the problem. It is a poor place to leave the answer.

## It isn't only me

Two days after my first essay, I posted a Frank Herbert line from Dune: "Once men turned their thinking over to machines in the hope that this would set them free. But that only permitted other men with machines to enslave them." Herbert named the worry. He couldn't measure it.

William U. Imoh had the numbers, from Stack Overflow's 2026 Developer Survey:

<figure class="chart" data-testid="chart-so-ai-usage">
<picture class="chart-light"><source media="(max-width: 639px)" srcset="/me/images/charts/so-ai-usage-light-narrow.svg" width="280" height="332"><img src="/me/images/charts/so-ai-usage-light.svg" width="640" height="304" alt="Horizontal bar chart from Stack Overflow's 2026 Developer Survey, all respondents. 64.1% visit Stack Overflow less for simple questions, 26.5% contribute less, and 1.2% contribute more. Respondents could choose more than one answer."></picture>
<picture class="chart-dark"><source media="(max-width: 639px)" srcset="/me/images/charts/so-ai-usage-dark-narrow.svg" width="280" height="332"><img src="/me/images/charts/so-ai-usage-dark.svg" width="640" height="304" alt="Horizontal bar chart from Stack Overflow's 2026 Developer Survey, all respondents. 64.1% visit Stack Overflow less for simple questions, 26.5% contribute less, and 1.2% contribute more. Respondents could choose more than one answer."></picture>
<p class="chart-source">Source: <a href="https://survey.stackoverflow.co/2026/community/data/so-change">Stack Overflow 2026 Developer Survey</a>, "How has AI changed your Stack Overflow usage? Select all that apply." Figures via William U. Imoh.</p>
</figure>

Fewer of us asking in public, fewer of us answering, almost nobody making up the difference.

When I reposted it, I wrote that this was what pushed me to write in the open. That wasn't quite true. It put industry-wide numbers on something I had already noticed closer to home.

## What I'd noticed at work

Inside a company, people still post what they learn in internal channels. My sense is that fewer people read them now. That's an impression, not a number. Everyone is busy with their own agents, me included, and if the AI seems to know everything already, reading what a colleague posted starts to feel optional.

## My own record

About ten years ago Kristofer Selbekk said every developer should have their own website. I did nothing about it for a decade. AI tools fixed that: the site went live 15 days after I started, and the first essay followed a week later.

So I checked what I've put on it. Two essays, one on my Claude Code bill and one a short fictional story about AI adoption, plus a run of LinkedIn posts.

Fixes from work: zero. Not one problem I've solved on the job, the kind of answer I used to find on Stack Overflow, has made it out. The tools that got the site live in 15 days are the same place every fix I could have put on it stays.

Two things stop it. Once Claude has solved something, it feels done. The answer is in hand, the urgency is gone, and the write-up never happens. And a fix at work comes wrapped in my employer's context, so getting it down to the general lesson, with nothing internal left in it, takes care.

## The next one is a fix

So the next essay is the alert channel: why one alert said +4260% when the real change was 3x, what was firing every night, and where the thresholds landed. The general lesson, nothing internal.

I know how a promise sounds from someone who just explained why the write-up never happens. So this one has a date: it goes up in December, before Christmas.

The pull request stays private. How I got there doesn't have to.
