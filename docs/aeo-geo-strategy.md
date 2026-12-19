# DISHA Career Lab — Agentic Engine Optimisation (AEO/GEO) plan

Method: the five-layer framework of the `seo-aeo-geo` skill (rampstackco/claude-skills),
plus schema and crawler access. Written 19 Dec 2026. Re-test quarterly (next: March 2027).

## 1. Audit before this change

| Layer | Before | Score /5 |
|---|---|---|
| Extractable content | `index.html` served only "DISHA Career Lab · Loading…" without JavaScript. All copy lives in the React bundle, so non-rendering AI crawlers saw no answer at all. | 0 |
| Citation worthiness | Real facts exist (5 dimensions, ₹1,200 price, 25–40 min, colleges and cut-offs) but only inside JS. One dated blog article with a byline. | 2 |
| Structured data | None on the home page or the blog. | 0 |
| AI-readable access | `robots.txt` allowed all; `sitemap.xml` listed a broken blog URL (`/blog/where-india-chooses-its-future/` instead of `.html`); no `llms.txt`; no meta description, canonical or Open Graph on the home page. | 1 |
| Entity signals | Team names and LinkedIn links are on the site, but only in JS. No Wikidata entry. | 1 |

## 2. What this change adds

- `index.html` head: description, canonical, robots, Open Graph, and JSON-LD (`Organization`, `WebSite`, `WebApplication` with the ₹1,200 INR offer, audience and feature list).
- `index.html` `#root`: a plain-HTML answer block (what DISHA is, who it's for, time, cost, languages) that crawlers read in the served HTML. React replaces it when the app mounts, so people see the app as before. Plus a `<noscript>` pointer.
- `about.html`: a fully static, quotable page. Question headings with answer-first paragraphs, a five-dimension table, numbered "how to start" steps, team and contact, with `FAQPage` and `BreadcrumbList` schema matching the visible text.
- `llms.txt`: curated site summary and key URLs for AI agents.
- `robots.txt`: AI search agents (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User) named and allowed; training crawlers unchanged (allowed via `*`).
- `sitemap.xml`: fixed blog URL, added `about.html` and the schools directory.
- Blog article: `Article` schema.

All facts are taken from the site's own copy (dimensions module, in-app FAQ answers, About team cards).

## 3. Priority queries (what agents should cite DISHA for)

1. career assessment test for class 10 students India
2. which stream to choose after class 10 test
3. career aptitude test for class 8 / 9 students
4. psychometric career test in Hindi
5. online career counselling test for school students price
6. career guidance test for students in Nepal
7. career assessment for school learners in South Africa
8. career test for students in UAE schools
9. Science vs Commerce vs Arts aptitude test
10. career test that suggests colleges and cut-offs
11. career assessment for schools (bulk enrolment)
12. career test without computer / paper-based for rural schools
13. what is DISHA Career Lab
14. 5-D career assessment interest aptitude personality
15. study abroad career test for Indian students

## 4. Gaps not closed by this PR

- **Current AI visibility not measured.** This work did not query ChatGPT, Claude, Perplexity or Gemini with the priority queries, so there is no baseline of who they cite today. Run the 15 queries after merge and again in March 2027.
- **Dimension names differ inside the app.** The in-app chat answer says "interest, aptitude, personality, values and circumstances", while the home page and these files say "orientation and emotional skill". Agents may see both; align the chat answer.
- **Entity strength.** No Wikidata entry, Google Business profile or third-party mentions yet. These are the main lever for branded queries.
- **Methodology page.** A short page on how each dimension is scored and validated would add citation weight.
- **AI training crawlers.** Still allowed. Owner's choice whether to block GPTBot, ClaudeBot, Google-Extended, CCBot and Applebot-Extended (search agents stay allowed either way).

## 5. Re-test schedule

Quarterly: re-run the priority queries, check `llms.txt` links return 200, update `dateModified` on `about.html` when facts (price, countries, dimensions) change.
