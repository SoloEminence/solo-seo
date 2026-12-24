# Google updates playbook

How to build tools and content that hold up when Google ships a spam or core update. Read it before planning a new tool, article or page set, and whenever traffic drops.

Nothing here guarantees a ranking. It removes the patterns Google says it acts against, and leans towards what independent data shows holding up.

Last checked: 2026-12-25

## Check what Google has published first

Google ran five spam updates and four core updates in 2026, and its documentation changes most weeks. Run this before planning pages and whenever traffic moves:

```bash
node <skill-dir>/scripts/google-updates.mjs
```

It reads three official sources since the "Last checked" date above: the Search Status Dashboard, the documentation changelog and the Search Central blog. Then:

1. Open and read the Google page behind every item marked READ. The summary isn't enough.
2. If it changes a rule here, update the rule and its link. If it affects a live site, tell the owner what to change and why.
3. Set "Last checked" to today only after reading them all. If a source says COULD NOT CHECK, open its page by hand first.

The January 2027 core update was already announced on the date above. Google says it covers freshness and longer, more complex questions.

Google says it [gives notice](https://developers.google.com/search/docs/ranking/stay-informed) of policy changes that need action. The back button rule came two months before enforcement, so checking regularly gives you time to fix things.

## How far to trust each rule

Every rule is tagged with where it comes from.

| Tag | Source | Weight |
|---|---|---|
| **[G]** | Google's policies and documentation | Follow it |
| **[R]** | Google's rater guidelines, December 2026 | What Google wants its systems to reward. Ratings don't directly change a page's ranking |
| **[D]** | Third-party data or case studies | A pattern, with its limits noted |
| **[H]** | This skill's own rule of thumb | Useful default, not a Google number |

SEO videos and social posts are leads. Trace a claim to one of the first three before acting on it, and drop it if you can't.

## Two kinds of update

- **Spam update:** better detection of policy violations. Fix the violation. Recovery can take months, and ranking gained from spammy links doesn't come back. [G: [spam updates](https://developers.google.com/search/docs/ranking/spam-updates)]
- **Core update:** a reassessment of which pages help most. A drop is not a penalty, and there may be nothing to "fix" beyond being more useful than the pages that passed you. [G: [core updates](https://developers.google.com/search/docs/ranking/core-updates)]

## The survival check

Answer these before building a page. One "no" in the first group stops the work.

**Stop:**

1. Would this page be worth making if Google sent it no visitors? [G: [helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)]
2. Does the page do the thing its title promises, right there, without sending people on to get it? A tool that leads to ads or another page instead of working is the policy's own example of misleading functionality. [G]
3. Is it clearly different from every page already on the site? Pages made to catch wording variations of one search are doorway or scaled content abuse. [G]
4. Do a searcher and Googlebot get the same page? [G]
5. Has a person checked every fact, title, description and alt text that AI helped write? [G: [generative AI](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)]

**Improve until yes:**

6. **Logo swap:** if a competitor put their logo on this page, would a reader notice? If not, it's commodity content. [D: Haynes]
7. Can you name one thing on it that an AI answer can't give in three bullet points: a working function, your own measurements, a real file you tested?
8. Is the useful part in the first screen? [R 5.2.2]
9. Does it fit what the site is about? Off-topic traffic pages are a repeated loser. [D: Ray]

Write the answers to 6 and 7 in the page map in `SITE.md`. If you can't fill them in, don't build the page.

## Free tools

Tools are one of the safer things to build, but only when they work.

**Why they hold up**

- Google counts interactive features such as calculators and tools as main content, and building page functionality counts as effort. [G, R 3.2]
- Raters are told to use the calculator, not just look at the page. A result whose calculator is broken gets the lowest "needs met" rating, and one that can't handle the input asked for is marked down too. [R 13.5, 13.6]
- In Germany, pages with their own data or a function gained in the November 2026 core update, while content that fits in a few sentences lost. [D: [Sistrix](https://www.sistrix.de/news/google-november-core-update-2026/), one country, and not every tool gained]
- In a review of 30+ sites, many of the pages that did well had a calculator or tool placed prominently. [D: [Haynes](https://www.searchenginejournal.com/november-core-update-hit-scaled-and-commodity-content-patterns-from-30-sites/600622/), sites unnamed]

**What still gets tools hit**

- **One tool, many near-copies.** A page per word, area code or "X vs Y" pair on the same template was among the patterns that fell in November 2026. Build one tool with an option instead. [D: [Ray, reported by Taylor](https://www.searchenginejournal.com/the-panda-style-update-happened-google-called-it-the-november-core-update/599767/), six unnamed sites]
- **A calculator bolted onto a weak page.** It doesn't change why the page is weak.
- **Filler under the tool.** Raters' own example of a low-quality page is a simple unit question buried in off-topic text. Explain what this tool does, its limits and how it was tested, then stop. [R 5.2]
- **Ads or steps before the tool.** Ads or interstitials that get in the way of the main content justify a low rating on their own. [R 5.3]

**Rules for each tool**

- Test it with real inputs, including one with a known answer, and show that example on the page.
- Handle the whole request. If people search with several conditions, such as size, format and limit, the tool should accept them all. Covering only part of a request is rated lower. [R 12.7.6, 13.5]
- State what it can't do. A failed input gets a clear message, never a wrong answer.
- Recheck every tool on a schedule, and after any dependency change. A broken tool is worse than no tool.
- Write a supporting article only when it answers a different question and passes the survival check by itself. Never create one per tool by default.

## Articles and comparisons

- Lead with first-hand evidence: what was tested, on what, and what happened. Summaries of other pages are the pattern raters mark lowest, even with credit given. [R 4.6.6]
- Put the answer first and keep the layout clean. Pages that buried the useful part under background text or ads were common among the November 2026 losers. [D: Haynes]
- Write plain, accurate titles. Exaggerated or misleading ones are grounds for a low rating. [R 5.2]
- Stay on subjects the site knows. Covering many topics to see what ranks, or entering a niche only for its traffic, is on Google's warning list. [G]
- Health, money, legal and safety pages need a real practitioner. Those sites tended to win over general information sites in November 2026. [D: Haynes]
- Skip definition pages and glossaries unless the site is the authority on the term. [D: Ray]
- **Comparisons:** publish a handful you can support from real use. Never publish both "A vs B" and "B vs A", and never rank your own product first in a "best" list without a disclosed method. Hundreds built from one formula is a pattern that fell in November 2026. [D]
- **Dates:** change a visible date only when the content changed. Fake freshness is a warning sign in Google's guidance and grounds for a low rating. So is moving "2026" to "2027" in a title when nothing else changed. [G, R 9.4]
- **Fresh for its own sake:** adding or deleting pages to make the site look active doesn't help. [G]
- **Collected content:** pages built from feeds, embeds or other people's posts need real added value, and so do affiliate pages. Copying the seller's description is thin affiliation. [G]
- **Reviews:** Google has a system that rewards original research by people who know the subject. Say what you tested and how. [G: [reviews system](https://developers.google.com/search/docs/ranking/reviews-system)]
- **Pictures and video:** add your own where they help, such as a screenshot of the real result. One in five AI Mode searches uses voice, images or documents. [G: [AI search post](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)]
- **Authors:** use real people. Invented names, AI headshots and made-up credentials are treated as deception. [G]
- **Translations:** a person who reads the language checks each page before it's indexable.

AI help is allowed. Many pages with little added for the reader is the violation, however they were made. [G]

## Growing without tripping scaled content

Google gives no safe number of pages. It judges purpose and value, so pace by evidence:

- Publish a small batch, confirm it gets crawled and indexed, then add more. This is also Glenn Gabe's advice after studying [sites that were removed from the index](https://www.gsqi.com/marketing-blog/google-algorithmically-deindexed/). [D]
- **Pause rule:** if fewer than half of the last batch is indexed after four weeks, stop adding pages. Improve and link the ones you have. [H]
- Tell the two states apart. "Discovered, not indexed" on a small site usually means low crawl demand, so earn links and link internally. "Crawled, not indexed" means Google looked and passed, so review quality. Either one rising across the site is an early warning. [D]
- Weak pages can affect more than themselves. Google ranks page by page, but uses site-wide signals too. [G: [ranking systems](https://developers.google.com/search/docs/ranking/ranking-systems-guide)]
- Don't try to rescue thin pages by adding AI text to them. One parts catalogue did that on about 200,000 pages after a drop, and saw no recovery. [D: Gabe, one site]
- Many pages for one search won't win more space. Google usually shows at most two results per site, and filters near-duplicates. [G: [ranking systems](https://developers.google.com/search/docs/ranking/ranking-systems-guide)]
- Keep weak but useful pages out of search with `noindex`. Google asks for scaled content to be excluded from Search.
- Don't use a subdomain or subfolder as a shield for risky pages. Google assumes new pages match the rest of the domain, and moving a violation to a new section can widen the action. [G]

## Traffic and monetization traps

These can sink a site whose content is fine:

- **Never reward searching.** AdSense publishers may not compensate people for performing searches or viewing ads outside rewarded formats. Making someone search Google and click your result to unlock something is close enough to avoid. [G: [AdSense policies](https://support.google.com/adsense/answer/48182)] It also fills Search Console with prompted brand searches, which hide whether real search traffic is growing.
- **Never gate a searcher.** No timer, unlock step or ad wall between a search visitor and the page they chose.
- **Never hide a gate from Googlebot.** Showing visitors something the crawler is excluded from is how cloaking starts. If it isn't fit for Google to see, don't show it to searchers.
- **Never touch the back button.** This has been enforced since June 2026, and applies even when an ad script causes it. Test Back with ads enabled. [G: [policy post](https://developers.google.com/search/blog/2026/04/back-button-hijacking)]
- **Never host copied material.** A large number of valid copyright removals can demote the rest of the site, not just the pages removed. [G: [ranking systems](https://developers.google.com/search/docs/ranking/ranking-systems-guide)]
- **Never buy an expired domain for its history** and fill it with unrelated pages. [G]
- **Assume someone will report it.** Since April 2026, Google may use spam reports from the public to take manual action. [G]
- **Skip the trick everyone is sharing.** Popular tactics are the easiest for Google to target next. [D: Ray's opinion]
- **Take part honestly.** Joining discussions about your product is fine. Paying people to praise it without saying so is not. [G]
- **Paid links** need `rel="sponsored"` or `nofollow`. The spam policies also cover attempts to manipulate Google's AI answers, so skip paid or staged mentions. [G]

## Audit a live site

Run this on any existing site before adding pages, after a Google update, or when the owner asks if the site is safe. Check in this order, because the first two can outweigh good content.

1. **Visit as a searcher.** In a real browser, open the main page types on phone and desktop with `https://www.google.com/` as the referrer, then again with none. Block ad domains so the test creates no ad impressions. The two visits must match: no gate, timer, redirect or extra ads for search visitors. Press Back once with ads allowed.
2. **Compare with what crawlers get.** Search the code for `Googlebot`, `webdriver` and `document.referrer`. Any rule that hides a visible element from crawlers, or shows one only to search visitors, needs a fix or a very good reason.
3. **Find the real search traffic.** In Search Console, leave out brand queries, then look for sudden jumps. High click rates on a few exact phrases often mean people were told to search them. Hidden queries are unknown, so don't count them either way.
4. **Check indexing by page type.** Count indexed, "crawled, not indexed" and "discovered, not indexed" for current pages only. Leave out old and removed URLs. Apply the pause rule above.
5. **Measure overlap.** Run `check-site` on the build. Ignore listing pages, then merge or rewrite the closest pairs.
6. **Read real pages.** Read at least two of each type against the survival check. Overlap scores can't show whether a page is useful.
7. **Use the tools.** Try each one with a known answer, or a sample if there are many.

Write the results in the site's own repo, most urgent first, with the evidence and the fix for each. Say what was measured, what was only sampled and what is your reading of a policy. Keep traffic numbers and site details out of public repos. Ask the owner before changing how the site earns money or handles visitors.

## Weekly watch

If the agent can schedule tasks, offer the owner a weekly run that:

- Runs `google-updates.mjs` and reads Google's page behind each READ item.
- Checks whether any of it affects the owner's live site, without changing the site.
- Updates this playbook only when a Google rule changed.
- Compares Search Console a week after a ranking update ends, without brand queries.
- Reports in one line first: nothing to do, or the one action needed.

## When traffic drops

1. Check Manual actions in Search Console. If one is listed, fix that first and request a review.
2. Rule out plain causes: `noindex`, `robots.txt`, 404s, a broken tool, seasonality, or a firewall or CAPTCHA blocking Google's crawlers.
3. Match the dates with `google-updates.mjs`. For a core update, wait a full week after it ends, then compare that week with the week before it began. [G]
4. Remove brand queries before judging. Split losses by folder and template, because recent losses often sit in one section.
5. Leave pages that still perform alone. Google advises against changing them. [G]
6. For each page that fell: improve it, merge it, or `noindex` it. Deleting is Google's last resort, for content that can't be saved. [G]
7. Return 404 or 410 for removed pages, or redirect to a true equivalent. Never redirect them all to the home page.
8. Don't make big changes while an update is still rolling out, or you won't know what caused what. Fixing a broken page is fine. [H]
9. Expect months. Avoid quick fixes, new domains and deleting pages days before an update.

## Worth trying, not proven

These came from SEO videos, and the original studies couldn't be found to check. Treat them as ideas to test, never as reasons to build many pages. **[H]**

- **Content that earns links by itself:** something you measure over time, a well-kept reference table, or a ranked test with real results. Each needs your own data or careful upkeep.
- **Pages that still get clicks from AI answers:** things to use, download, look at or check against the reader's own situation. Pages that a short answer can replace get fewer.
- **Open FAQs:** answers shown in full may do better than answers hidden behind a click.
- **A "Favorite" button:** the button itself is official, and people who add the site see it more often in Google. How much it helps a small site is unknown. [G: [AI search post](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)]

## Claims to ignore

These come up often, without evidence good enough to act on:

- A page passes because an AI detector says it's human.
- A set number of pages a day is safe.
- Adding `llms.txt`, chunking text or special markup helps in Google. Google says it doesn't. [G: [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)]
- A tool, score or service is approved by Google, or can see its ranking data. Google says neither is true. [G: [third-party SEO advice](https://developers.google.com/search/docs/fundamentals/third-party-seo)]
- A patent or leaked field proves how ranking works today.
- One screenshot of a traffic graph proves a cause.
