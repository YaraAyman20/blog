# Site log

A dated record of changes to the blog: what changed, why, and how it was checked.

## 2026-11-30: blog created

- **What:** new Jekyll site in its own repo (`YaraAyman20/blog`), served by GitHub Pages at https://yaraayman20.github.io/blog/. Pages: Posts (with tag filter), Papers (shelf built from `_data/papers.yml`), Tags, About, RSS (`feed.xml`), 404.
- **Theme:** rose pink `#e6b5c0` on cream, Fredoka (headings) + Nunito (body), dotted-paper background, automatic dark mode. Link text uses a darker rose (`#a3485f`) so it stays readable against the light background.
- **Why a separate repo:** the homepage repo (`Yara`) uses the jekyll-theme-minimal layout. A separate repo keeps the blog's own look, and it still lives under the same domain.
- **Homepage:** added a "My Blogs" item to the nav in `Yara/_layouts/default.html`, linking to the blog.
- **First post:** "Self-evolving agents & RSI: who improves the improver?" covers the two kinds of self-improvement, the Gödel Machine, Promptbreeder, STOP, Gödel Agent, SICA, DGM, HGM, Hyperagents, plus kind-1 examples (Reflexion, ADAS, AlphaEvolve). DGM, HGM, Hyperagents and SICA numbers were checked against arXiv abstracts and listings on 2026-11-30.
- **Checked:** `jekyll build` with no errors (local Jekyll 4.4.1; GitHub Pages uses 3.x, so no Sass and no extra plugins beyond jekyll-seo-tag). Took headless Chrome screenshots of home, post and papers pages.

## 2026-11-30: blog list page redesigned

- **What:** the front page is now a simple list titled "My Blog". Posts are grouped by year; each row shows title · series · date, and clicking the title opens the post. The intro card and post cards were removed. The nav item "Posts" was renamed "Blog". Added a `series` field to the post front matter and to `TEMPLATE.md`.
- **Why:** Yara wanted the blog front page to be a list of titles, like Baochun Li's blog (same layout, not the same design).
- **Checked:** `jekyll build` with no errors; headless Chrome screenshot of the new list page.

## 2026-11-30: link moved from homepage to GitHub profile

- **What:** removed the "My Blogs" nav item from the personal homepage (`Yara` repo). Added a "🌸 My blogs" link to the GitHub profile README (`YaraAyman20/YaraAyman20`). The blog's back-link (header button, footer, About page) now points to github.com/YaraAyman20 instead of the homepage.
- **Why:** Yara wants the blog kept separate from the personal homepage, with the entry point on the GitHub profile.

## 2026-11-30: restyled to a plain reading-notes look

- **What:** the blog list now follows Baochun Li's layout: "My Blog" heading and subtitle, a rule, then each post as a bold serif title, a line with date • year chip • tag chips, and a one-line summary. Fonts changed to Source Serif 4 on a cream background (`#fffdf2`); pink `#e6b5c0` kept for small accents (✿, hover underline, callouts). The header is now the site name on the left and Blog / Tags / About on the right.
- **Removed:** Papers page (`papers.html`), RSS (`feed.xml` and its link), the "↩ GitHub" header button, and the back-link on the About page. Footer now reads "♡ by Yara Abouelenin · github". Config key `homepage_url` renamed to `github_url`.
- **Post:** replaced the student analogy with a blacksmith-and-hammer example (hammer = the improver, swords = the agent's results). Analogy callout icon changed 🍰 → 💡.
- **Why:** Yara asked for a page that looks like Baochun's, with fewer links.
- **Checked:** `jekyll build` with no errors; headless Chrome screenshots of the list and the post.

## 2026-11-30: back to the pink design, keeping the list order

- **What:** restored the earlier look: Fredoka + Nunito fonts, dotted pink background, round flower logo with tagline, pill-shaped menu buttons, dashed pink lines. The blog list keeps Baochun Li's order (title → date • year/tag chips → one-line summary), now styled with pink chips and a pink highlight on hover. Kept from the last change: no Papers page, no RSS, no back-link, footer "♡ by Yara Abouelenin · github", blacksmith analogy, 💡 analogy icon.
- **Why:** Yara preferred the earlier pink design, with only the list order taken from Baochun's page.
- **Checked:** `jekyll build` with no errors; headless Chrome screenshot of the list page.

## 2026-11-30: new analogy in the first post

- **What:** replaced the blacksmith-and-hammer analogy with "a little baker and her cookies". The recipe is the agent, the cookies are its results, and her way of fixing the recipe is the improver. Kind 2 = she also improves how she fixes the recipe.
- **Why:** Yara asked for something cuter that's still easy to explain.

## 2026-11-30: first post trimmed, second post added

- **First post edits:** new general summary; removed the DGM/HGM sentence from the short version; removed the "Kind 1 in practice" section (Reflexion, ADAS, AlphaEvolve) and the Huxley-Gödel Machine section, along with their table rows and other mentions. Added a "What about the weights?" note covering STaR, Self-Rewarding LMs and SEAL. "If you only read three" is now STOP, DGM, Hyperagents. `_data/papers.yml` gained star, self-rewarding, seal and fgse.
- **New post:** "Before an agent remembers: falsification-gated self-evolution" (arXiv 2611.14326, Tang et al., Nov 2026). Contents: lesson-as-hypothesis, temporary copy, three test sets (8 similar / 16 tricky / 16 old wins), the commit/refine/reject gate (η = 3%, δ = 5%, β = 1%), results (WebArena 39.8%, AppWorld 78.8%, harmful saved lessons 3.6% vs 7.9–11.5% for baselines), ablations, cost, limits, open questions. New diagram `fgse-pipeline.svg`.
- **Sources:** numbers read from the arXiv HTML full text (Table 1, Table 5, Table 6, Sec. 6.3, App. C.5 and D.2). The ablation table's backbone is not named in the paper.
- **Gotcha:** a post dated later than the build time is hidden by Jekyll (future posts are skipped). I first set the time to 20:00 and had to move it to 12:00.
- **Checked:** `jekyll build` with no errors; screenshots of the list and the new post.

## 2026-11-30: date fix, table fix, questions hidden

- **Date:** "Self-evolving agents & RSI" moved to Saturday, Nov 28, 2026 (file renamed to `2026-11-28-…`). Its URL is now `/2026/11/28/self-evolving-agents-and-rsi/`, and the link to it in the FGSE post was updated.
- **Tables:** the pink header row and the rounded box didn't line up, because the table used `display:block`, which shrinks the header to the content while the box stays full width. Each table now sits inside a `.table-wrap` box (added by `site.js`), and the table itself is a normal full-width table.
- **FGSE post:** the "My open questions" section is wrapped in `{% comment %}…{% endcomment %}`. It's hidden on the page but kept in the file; delete those two lines to show it again.
- **Checked:** clean `jekyll build`; screenshots of the list (Nov 28 date) and the FGSE tables.

## 2026-11-30: Trim RSI post
- **What:** In "Self-evolving agents & RSI", shortened the "What about the weights?" note to one example (SEAL); removed the "Where each paper sits" table and the "If you only read three" section. Dropped star, self-rewarding and survey-self-evolving from the post's `papers:` list since they're no longer mentioned.
- **Why:** Yara asked for a leaner post.

## 2026-11-30: Remove duplicate RSI post
- **What:** Commit f0f02db re-added the old `2026-11-30-self-evolving-agents-and-rsi.md` (an older copy whose only change was the summary). Moved that summary edit into `2026-11-28-...` and deleted the duplicate.
- **Why:** The blog list showed the post twice (Nov 30 and Nov 28).
- **Tip:** The post's file is now `_posts/2026-11-28-self-evolving-agents-and-rsi.md`. Pull before editing so an old copy doesn't come back.

## 2026-12-01: About page credit
- **What:** About page now reads "Inspired by my supervisor, Prof. Baochun Li, Professor in the Department of Electrical and Computer Engineering at the University of Toronto", linking to his homepage (iqua.ece.utoronto.ca/bli/). His title is from his official bio page.

## 2026-12-01: About page credit, take 2
- **What:** Removed the link to Prof. Li's page; now "Professor Baochun Li, from the Department of Electrical and Computer Engineering at the University of Toronto".

## 2026-12-01: About page credit, take 3
- **What:** Back to just "Inspired by my supervisor." at Yara's request.

## 2026-12-01: RSI post trim
- **What:** Removed "But its ceiling is set by whoever designed the improver, usually a human." from the kind-1 paragraph.

## 2026-12-01: No author names in post text
- **What:** Removed author names from the RSI post body (Schmidhuber in the Gödel Machine section; the DGM author list; "also led by Jenny Zhang" in Hyperagents). Kept Karl Popper in the FGSE post (philosopher, not a paper author) and authors in the "Papers in this post" box.

## 2026-12-01: Flower burst on title click
- **What:** Clicking "Yara's Notebook" in the header bursts 14 white ✿ flowers (pink outline) out from the mouse, then goes to the blog home after 0.65s (stays put if already there). The little flower still spins on hover. Code: `assets/js/site.js` (flower burst block) + `.petal` in `style.css`.
- **Details:** Ctrl/Cmd-click still opens a new tab normally; keyboard Enter bursts from the little flower; skipped for people who turn on "reduce motion".
- **Tested:** headless Chrome screenshot mid-burst.

## 2026-12-01: Diagram: scores arrow in kind 2
- **What:** Added the "scores" arrow (agent → improver) on the kind-2 side of `two-kinds.svg`, matching kind 1. The kind-2 box got a bit taller to fit both arrows; updated the screen-reader description.
- **Why:** In kind 2 the improver also uses the agent's scores to decide what to keep (e.g. DGM, Hyperagents).
