---
title: I was right about my AI coding bill for the wrong reason
description: "My Claude Code spend fell two-thirds, and my habits weren't why. A default capped sessions at about 167k tokens. When an update lifted it on 2 October, spend doubled."
tldr: "My Claude Code spend really did fall two-thirds after I left Opus 4.7, but not because of my habits. A Claude Code default capped my sessions at about 167k tokens, and when an update lifted it on 2 October, spend doubled. Pin the defaults that drive cost, watch daily spend rather than session cost, and check the cause against the bill."
date: 2026-10-16
updated: 2026-11-16
updateNote: Added the after numbers for 16 October to 14 November.
updateSection: What happened next
cover: images/writing/ai-coding-bill-wrong-reason-cover-light.webp
coverDark: images/writing/ai-coding-bill-wrong-reason-cover-dark.webp
ogImage: images/writing/ai-coding-bill-wrong-reason-og.png
linkedin: https://www.linkedin.com/feed/update/urn:li:ugcPost:7516723306952155136/
---
Earlier this month I posted that most of my Claude Code bill wasn't paying for code. Over 90% of the spend went to re-sending conversation history. Then I set out to build two habits: clear every session in the evening, and keep each task's context in a Markdown file so a fresh session can pick it up. I believed the model was capping my sessions at around 160k tokens. A cost analysis Claude ran on my transcripts said my daily spend had dropped by about two-thirds, and I believed I was delivering more.

That's what I would have told you. Then I checked it against the bill. The number held up. Almost nothing behind it did.

## What I believed vs what the bill shows

Same person, three periods. Spend comes from my cloud billing, by day and model. Session sizes and call-level detail come from Claude Code's own transcripts, because billing can't see either. My first estimate from the transcripts undercounted the older weeks, which is why spend here comes from the bill. I leave out 26 September, the day I switched models, because it mixes both.

| | I believed | The data shows |
|---|---|---|
| Spend vs Opus 4.7 | Down two-thirds, thanks to my habits | Down two-thirds, but not from my habits |
| 160k session cap | Set by the model | A Claude Code default, until 2 October |
| Evening clear | A habit I was building | Didn't happen: 11 of 12 mornings |
| Delivering more | Yes | No measure I have shows it |

So my number was right and my reason was wrong. Spend fell to about a sixth *before* 3 October, while a Claude Code default capped my sessions, then doubled after an update on 2 October moved that cap to about a million tokens. Eleven of twelve mornings started in yesterday's session. The Markdown file per task I can't measure either way.

<figure class="chart" data-testid="chart-spend-billing">
<p class="chart-title">Spend fell to a sixth before 3 October, then doubled after.</p>
<picture class="chart-light"><source media="(max-width: 639px)" srcset="/me/images/charts/spend-billing-light-narrow.svg" width="280" height="487"><img src="/me/images/charts/spend-billing-light.svg" width="640" height="410" alt="Line chart of daily billed spend, indexed so the Opus 4.7 average is 100. Spend averaged 100 on Opus 4.7, fell to an average of 16 on the capped newer models before 3 October, then doubled to an average of 33 after it. Markers show Claude Code 2.1.287 on 2 October and 3 October, when I set out to build the habits."></picture>
<picture class="chart-dark"><source media="(max-width: 639px)" srcset="/me/images/charts/spend-billing-dark-narrow.svg" width="280" height="487"><img src="/me/images/charts/spend-billing-dark.svg" width="640" height="410" alt="Line chart of daily billed spend, indexed so the Opus 4.7 average is 100. Spend averaged 100 on Opus 4.7, fell to an average of 16 on the capped newer models before 3 October, then doubled to an average of 33 after it. Markers show Claude Code 2.1.287 on 2 October and 3 October, when I set out to build the habits."></picture>
</figure>

## The cap wasn't the model's

The cheap week was cheap because Claude Code compacted my sessions at about 167k tokens, several times a day. I thought the model was doing that. It was Claude Code's default at the time, and nothing in my config set a limit until 15 October, when I went to check.

Then the default moved. On Opus 4.7 my sessions already ran to a million tokens. When I moved to newer models in late September, Claude Code capped them at 200k, even though the model itself accepted a million. Claude Code 2.1.287, released 1 October, made a 1M window the default for the newer models on Vertex and the other cloud providers too. My setup picked it up on 2 October. The compaction point moved with the window, from about 167k to nearly a million, and my sessions grew past 800k.

<figure class="chart" data-testid="chart-context-bars">
<p class="chart-title">From 2 October my sessions stopped stopping at 167k.</p>
<picture class="chart-light"><source media="(max-width: 639px)" srcset="/me/images/charts/context-bars-light-narrow.svg" width="280" height="487"><img src="/me/images/charts/context-bars-light.svg" width="640" height="410" alt="Bar chart of the largest context per day, 8 September to 14 October. It reached close to 1M tokens on several days on Opus 4.7, was capped near 167k tokens for five days after the model switch on 27 September, then rose again after Claude Code 2.1.287 on 2 October, peaking near 950k tokens on 8 October."></picture>
<picture class="chart-dark"><source media="(max-width: 639px)" srcset="/me/images/charts/context-bars-dark-narrow.svg" width="280" height="487"><img src="/me/images/charts/context-bars-dark.svg" width="640" height="410" alt="Bar chart of the largest context per day, 8 September to 14 October. It reached close to 1M tokens on several days on Opus 4.7, was capped near 167k tokens for five days after the model switch on 27 September, then rose again after Claude Code 2.1.287 on 2 October, peaking near 950k tokens on 8 October."></picture>
</figure>

## The clear I didn't do

On 11 of 12 mornings, my first call of the day landed in a session from an earlier day, carrying a median third of a million tokens of yesterday. I meant to clear. I usually didn't. Those two weeks were a production incident and a big piece of work I can't say more about, and at the end of most days I was mid-task. Then the kids come home from barnehage and the rest of family life takes over, and the session is still there in the morning, carrying yesterday.

## Why size is the whole story

The price of one call scales with how much context it carries. In my logs, a call at 500–600k tokens costs three to four times what a call at 100–200k does. Between the cheap week and after, the price at a given size barely moved. What moved was how many calls ran big: none above 300k in the cheap week, one in six above 500k after. That explains the rise after 3 October. Why spend is still a third of the Opus 4.7 level, I can't fully explain yet.

And the expensive moment is the pause. Since 3 October, about 90% of what I paid to rebuild the cache came on calls after a gap of five minutes or more, which is how long the cache lives.

## What I believed about delivery

I believed I was delivering more. The logs can't show it. Since 3 October, output tokens are down, file edits and shell commands are flat, fewer repos get touched, and commits in work repos are too noisy to read either way. Those can't see task size, work outside Claude Code, or quality, so this doesn't prove I delivered less. It means "more" was a feeling.

Quality is a bit better. My PRs get fewer review comments, and peers accept my Slack messages without back-and-forth. One thing helps: I tag text for humans and text for machines separately, in PR descriptions and on Slack, so people skip the machine part and read less. But I switched models in the same window, so some of this could be the models, not me.

## Why I didn't notice

I didn't notice because the number I had was right. Two-thirds down against the old model is true, so I had no reason to look closer. But the drop came the week before I started on the habits, and when spend doubled after 3 October, my status line couldn't show it. The dollar figure is the part of my status line I watch most, but it's the cost of one session, not one day, and a session that never ends never gives me a day's total. I watched the meter and missed the bill.

<img src="/me/images/writing/claude-code-status-line.png" width="1060" height="112" alt="Claude Code status line in a terminal: model Opus 5.5, project folder, session cost (hidden), and session duration 112,376 seconds, about 31 hours. It shows the cost of one session that has run for more than a day, not the cost of any day.">

If I could have the right number for the wrong reason, with a status line on screen and a cost analysis two weeks old, I'd bet most engineers know roughly what they spend and not why.

## What I'd tell anyone using a coding agent

- Pin the defaults that drive cost, like the auto-compact point, in your global config from day one, and re-measure after every tool or model update. Updates are when defaults move, and I only found mine when I went looking.
- Make the day's spend visible, not just the session's. My status line shows session cost, and a session that never ends never shows you a day. This week it showed a 31-hour session, which should have been my first hint.
- Your sense of the spend can be right and still tell you nothing about why. Check the cause against the bill, not only your local logs. Mine undercounted.

## What I'd tell a tech lead

- Org-level usage dashboards are infrastructure work. Don't wait for them. A billing export, broken down by day and model, gets you most of the way today.
- Write down which defaults drive cost and check them after every update, as a team, not one engineer at a time.

## What happened next

I measured a full month, 16 October to 14 November, from the same transcripts. On a typical day, spend fell by about 70% against the uncapped weeks, and landed below where the old cap had it. The average fell less, about 45%, and is still about 14% above the old cap, because one build week in early November carried seven in ten dollars of the second half's spend. The setting caps how big each call gets, not how much I work. Per call, cost is down about 60%, roughly back to the old cap.

These numbers are list prices from my transcripts, not the bill, so the chart has its own index. Between the old cap and the uncapped weeks it shows the same ratio as the billed chart above.

<figure class="chart" data-testid="chart-spend-list-price">
<p class="chart-title">The typical day fell 70% the day I pinned auto-compact. The rules on 27 October changed nothing.</p>
<picture class="chart-light"><source media="(max-width: 639px)" srcset="/me/images/charts/spend-list-price-light-narrow.svg" width="280" height="613"><img src="/me/images/charts/spend-list-price-light.svg" width="640" height="476" alt="Bar chart of daily spend at list price from my transcripts, indexed so the average of the uncapped weeks, 3 to 14 October, is 100. This is a different index from the billed-spend chart above. The typical day was 47 under the old cap and 99 in the uncapped weeks. After I set auto-compact to 250k on 16 October the typical day fell to 29. The average was 55 because 2 to 6 November, a build week with days between 91 and 194, made up 71% of spend from 27 October. Markers show the setting change on 16 October and the extra rules on 27 October, which made no visible difference."></picture>
<picture class="chart-dark"><source media="(max-width: 639px)" srcset="/me/images/charts/spend-list-price-dark-narrow.svg" width="280" height="613"><img src="/me/images/charts/spend-list-price-dark.svg" width="640" height="476" alt="Bar chart of daily spend at list price from my transcripts, indexed so the average of the uncapped weeks, 3 to 14 October, is 100. This is a different index from the billed-spend chart above. The typical day was 47 under the old cap and 99 in the uncapped weeks. After I set auto-compact to 250k on 16 October the typical day fell to 29. The average was 55 because 2 to 6 November, a build week with days between 91 and 194, made up 71% of spend from 27 October. Markers show the setting change on 16 October and the extra rules on 27 October, which made no visible difference."></picture>
</figure>

The setting fires at about 218k, not 250k, because Claude Code keeps a buffer. Only one session went far past it: a single PDF read jumped it from about 190k to about 860k in one step. The limit is checked between turns, not inside one.

Eleven days in, I added rules to help the habit along: Claude nudges me to clear when I switch tasks, and reminds me to wrap up before four. On top of the setting, they changed nothing I can measure, though that's 7 or 8 weekdays a side, with different work in each. The cost drop happened the day the setting changed and stayed flat after the rules went in. I clear a bit more often and sessions got shorter, but both had started before the rules existed. I followed 4 of 16 nudges.

The habit still didn't happen. Most mornings I still picked up yesterday's session, though fewer than before: about six in ten, down from nine. It matters less now. The context a morning carries over fell from about 330k tokens to around 80k. One line of config didn't build the habit. It made skipping it cheap.

<figure class="chart" data-testid="chart-morning-context">
<p class="chart-title">Six in ten mornings still start in yesterday's session. Each now carries a quarter of what it did.</p>
<picture class="chart-light"><source media="(max-width: 639px)" srcset="/me/images/charts/morning-context-light-narrow.svg" width="280" height="451"><img src="/me/images/charts/morning-context-light.svg" width="640" height="410" alt="Dot plot of the first call of each morning, 3 October to 14 November, showing how many tokens of context it carried. In the uncapped weeks 11 of 12 mornings started in an earlier day's session, with a median of about 331k tokens. After I set auto-compact to 250k on 16 October no morning was above about 215k, and the median was about 79k, then about 76k after the extra rules on 27 October. 18 of the 28 mornings since 16 October, six in ten, still carried over from an earlier day."></picture>
<picture class="chart-dark"><source media="(max-width: 639px)" srcset="/me/images/charts/morning-context-dark-narrow.svg" width="280" height="451"><img src="/me/images/charts/morning-context-dark.svg" width="640" height="410" alt="Dot plot of the first call of each morning, 3 October to 14 November, showing how many tokens of context it carried. In the uncapped weeks 11 of 12 mornings started in an earlier day's session, with a median of about 331k tokens. After I set auto-compact to 250k on 16 October no morning was above about 215k, and the median was about 79k, then about 76k after the extra rules on 27 October. 18 of the 28 mornings since 16 October, six in ten, still carried over from an earlier day."></picture>
</figure>

Same caveats as before: small samples, and nothing here shows I delivered more.

If you run coding agents across a team: how do you find out a default changed before the bill tells you?
