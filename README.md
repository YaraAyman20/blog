# Yara's Notebook 🌸

My research blog: papers explained simply, for others and for future me.

**Live:** https://yaraayman20.github.io/blog/
**Linked from:** my GitHub profile README (repo `YaraAyman20/YaraAyman20`) → "My blogs". Not linked from my personal homepage.

It's a plain Jekyll site. GitHub Pages builds it automatically on every push to `main`, so there are no build steps to run on GitHub.

---

## Writing a new post (the 3-step version)

1. **Copy the template.** Copy `TEMPLATE.md` into `_posts/` and name it `YYYY-MM-DD-short-title.md`, for example `_posts/2026-12-07-memory-in-agents.md`.
2. **Write.** Fill in the front matter (title, summary, emoji, series, tags, papers) and write in Markdown. `series` is the grey label next to the title on the blog list (e.g. "Self Improvement").
3. **Publish.**
   ```bash
   cd ~/Documents/GitHub/blog
   git add -A && git commit -m "Post: memory in agents" && git push
   ```
   The site updates about a minute later.

Not ready to publish? Put the file in `_drafts/` (no date in the name). Drafts only show up locally, with `--drafts`.

## Previewing on my laptop

```bash
cd ~/Documents/GitHub/blog
jekyll serve --livereload          # add --drafts to also see drafts
```
Then open http://127.0.0.1:4000/blog/. The page refreshes each time I save.

## Adding a paper to the shelf

Add an entry to `_data/papers.yml` (copy an existing one). Then list its key in a post's front matter:
```yaml
papers: [dgm, hgm]
```
The paper then appears in the "Papers in this post" box at the end of that post, and on the **Papers** page with a link back to the post.
`topic` must be one of the headings listed at the top of `papers.html`. To add a new heading, add it there too.

## Writing toolbox (copy & paste)

**Callout boxes:** write a blockquote, then put the class on the next line.
```markdown
> **The short version.** One-paragraph summary.
{: .tldr}

> A side note or definition.
{: .note}

> An everyday comparison.
{: .analogy}

> The one thing to remember.
{: .key}

> - an open question I have
{: .question}
```

**Two cards side by side** (kind A vs kind B):
```markdown
<div class="compare" markdown="1">
<div markdown="1">
#### Left title
Text...
</div>
<div markdown="1">
#### Right title (pink)
Text...
</div>
</div>
```

**Highlight:** `<mark>important words</mark>`

**Timeline:** see the "road to the Darwin Gödel Machine" section of the first post.

**Diagram:** save an SVG in `_includes/diagrams/` and add:
```markdown
<figure class="diagram">
{% include diagrams/my-diagram.svg %}
<figcaption>Caption here.</figcaption>
</figure>
```
Use the classes `d-box`, `d-box-pink`, `d-box-fixed`, `d-text`, `d-small`, `d-title` and `d-arrow` so it matches the theme and works in dark mode. `two-kinds.svg` is an example.

**Images:** put them in `assets/img/` and use `![alt text]({{ '/assets/img/name.png' | relative_url }})`.

## Where things live

| Path | What |
|---|---|
| `_posts/` | published posts |
| `_drafts/` | unpublished drafts |
| `_data/papers.yml` | the paper shelf |
| `_includes/diagrams/` | SVG diagrams |
| `assets/css/style.css` | the whole look (theme colour `#e6b5c0` is at the top) |
| `_config.yml` | title, tagline, homepage link |
| `LOG.md` | change log of the site itself |
