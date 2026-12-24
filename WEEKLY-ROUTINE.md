# Weekly routine

Save this file in the project root as WEEKLY-ROUTINE.md, then schedule it (see the message at the bottom).

Read BUILD-PROMPT.md, BLOG-QUEUE.md and BUILD-REPORT.md, then do the steps in order. Never report a step as done if it did not happen. If you cannot access the project files, deploy, or open Search Console, stop and report it.

## Every week

### 1. Check indexing and fix
1. Run URL Inspection on every published URL not yet confirmed as indexed. Keep the status list in BUILD-REPORT.md.
2. Find each cause and fix it: noindex, robots.txt block, wrong canonical, redirect or 404, missing from sitemap, no internal links, thin or duplicate content.
3. Deploy, verify on the live site, and request indexing for the fixed pages.
4. A page under 14 days old with no technical fault is only waiting: leave it. Do not change indexed pages in this step.
5. If more than half of the pages older than 14 days are still not indexed, skip step 2 this week, improve those pages and report.

### 2. Publish the batch
Follow Sections 6D, 6C, 6G and 7D of BUILD-PROMPT.md. Link new posts into their hubs, deploy, update sitemap.xml and llms.txt, request indexing (stop at the daily limit and list the rest), and update BLOG-QUEUE.md.

### 3. Report
What was not indexed, what was fixed, what was published, what is waiting for me.

## Also, in the first run of each month

### Start by asking me for what you need
Send this message first, with the real domains, country, month and dates filled in. Do not just say "monthly maintenance is due".

> **Monthly check for [our domain]. I need this from you:**
>
> **1. Two Semrush files.** For each domain: open Semrush > SEO > Organic Research (or Organic Rankings), type the domain, choose [target country], open the Positions tab, click Export > CSV.
> - Reference website [reference domain]: name it `positions-reference-[YYYY-MM].csv`
> - Our website [our domain]: name it `positions-ours-[YYYY-MM].csv`
>
> Attach both here. If Semrush shows no data for our domain, tell me and I will use Search Console.
>
> **2. Your approval** (I will list the pages after comparing): which changes to indexed pages may I make?
>
> **3. Backlink messages** (I will draft them below): send them, then tell me which ones you sent and any replies.

Do the rest of the run without waiting. Do the steps that need my files or approval when they arrive. At the end, and at the top of every weekly report until it is done, list what you are still waiting for under "Waiting on you". If last month's backlink messages have no status, ask about them.

### 4. Scoreboard (are we beating the reference website?)
Using the two Semrush files requested above, add to SCOREBOARD.md for each main keyword: | Date | Keyword | Reference position | Our position | Change |. If Semrush shows nothing for our domain yet, use Search Console's average position and label it. Say plainly who is ahead. For keywords where we are behind, say what the leading page has that ours lacks.

### 5. Backlinks
Find up to 5 real third-party sites that could genuinely link to us (relevant directories, forums, blogs, review sites). Give a reason and a short outreach draft for each. I send them. No paid links, link schemes or links from my other websites. Record them in BACKLINKS.md with their status.

### 6. Improve
From Search Console and the scoreboard, list pages worth improving (falling clicks, impressions without clicks, stuck positions). Wait for my approval before changing indexed pages.

### 7. Health
Check for broken links and images, robots.txt, llms.txt, sitemap, schema, matching contact details, and new Google updates (developers.google.com/search/updates, status.search.google.com).

---

## Message to paste into the build conversation
Create a persistent Scheduled Automation for this project that runs weekly, starting on [DATE: one week after the website went live]. Each run: read WEEKLY-ROUTINE.md in this project and follow it. Save that file and BUILD-PROMPT.md in the project first if they are not there. Before scheduling, do a test run that only checks access to the project files, deployment and Search Console, and publishes nothing.
