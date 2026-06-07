# Sips & Shade 🍷 — Your Daily Pour of Bravo Drama

A witty, shady, daily Bravo blog + Instagram content engine. Zero build tools, zero dependencies — just static files you can host free.

## What's in here

```
bravo-blog/
├── index.html              # Homepage (renders the post grid)
├── post.html               # Single-post template (reads ?id=slug)
├── assets/
│   ├── style.css           # All the styling (wine + gold brand)
│   └── app.js              # Tiny renderer — no frameworks
├── posts/
│   ├── index.json          # The master list (newest first) — homepage reads this
│   └── <slug>.json         # One file per post (title, body HTML, shade meter, etc.)
├── instagram/
│   └── YYYY-MM-DD-captions.md   # Ready-to-post IG captions, one file per day
├── scripts/
│   └── daily-brief.md      # The exact instructions the daily agent follows
├── CONTENT_PLAYBOOK.md     # Brand voice + how a post gets made
└── README.md               # You are here
```

## Preview it locally

Because the pages fetch JSON, open it through a local server (NOT by double-clicking the HTML):

```bash
cd ~/bravo-blog
python3 -m http.server 8000
```

Then visit **http://localhost:8000** in your browser. Done.

## Launch it to the world (free)

Pick one — both are free and take ~5 minutes:

### Option A — Netlify (easiest, drag & drop)
1. Go to https://app.netlify.com/drop
2. Drag the entire `bravo-blog` folder onto the page.
3. You get a live URL instantly (e.g. `sips-and-shade.netlify.app`). Rename it in Site settings.
4. To update later: drag the folder again, or connect a GitHub repo for auto-deploys.

### Option B — GitHub Pages
1. Create a repo, push this folder to it.
2. Repo → Settings → Pages → Source: `main` branch, `/root`.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

Want a custom domain (e.g. `sipsandshade.com`)? Buy one (~$12/yr) and point it at Netlify/Pages — both support custom domains free.

## How a new post gets added

Each day the content agent (or you) does three things:

1. **Write the post:** create `posts/<slug>.json` (copy the shape of an existing one).
2. **List it:** add an entry to the TOP of `posts/index.json` (newest first).
3. **Caption it:** add the Instagram caption to `instagram/YYYY-MM-DD-captions.md`.

That's it — refresh the homepage and the new post appears. See `CONTENT_PLAYBOOK.md` for the voice and the full recipe.

## Post JSON shape

```json
{
  "slug": "url-safe-name",
  "title": "The witty headline",
  "tag": "RHOBH",            // franchise / category pill
  "emoji": "💸",             // shows on the card thumbnail
  "date": "2026-06-07",      // YYYY-MM-DD
  "readTime": "3 min read",
  "shade": 4,                // 1–5 🔥 "shade meter"
  "dek": "One-sentence teaser shown on the card.",
  "body": "<p>HTML body. Use <h2>, <blockquote>, <ul>, <strong>.</p>"
}
```

## Instagram
The account itself you create (Instagram needs your phone/email). Handle suggestion: **@sipsandshade**. Each morning, captions land in `instagram/`. Pair them with a simple text-on-color graphic (Canva templates in wine + gold). Recaps post best the morning after an episode airs.
