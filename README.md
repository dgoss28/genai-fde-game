# GenAI FDE Drills

A tiny, mobile-first browser game for drilling the **GenAI Forward Deployed Engineer**
interview through active recall. Two card types:

- **MCQ** — multiple choice for crisp facts (definitions, "what does temperature do",
  AWS↔GCP names, complexity, Python idioms). Pick one; locked feedback with an explanation.
- **Recall** — for the explain-it-aloud concepts the interview actually scores. You read the
  prompt, **say your answer out loud**, then reveal a model answer and grade yourself
  *Missed / Shaky / Got it*. Cards you miss resurface within the session.

Content is distilled from the `genai-fde-prep/` notes: LLM fundamentals, prompting, RAG,
agents, training/serving, eval & safety, plus Python-for-TS fluency and DSA patterns.
Pure HTML/CSS/JS — no build step, no dependencies, no server.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages (free)
All paths are relative, so it works from a Pages subpath. No build step.

1. Push to a GitHub repo, then **Settings → Pages → Deploy from a branch → `main` / root**.
2. Your site appears at `https://<you>.github.io/genai-fde-game/`.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Markup |
| `styles.css` | Mobile-first styling + dark mode |
| `app.js` | Game engine (filtering, spaced resurfacing, scoring, localStorage) |
| `data.js` | Concatenates the deck files into one `CARDS` array |
| `data/genai_1.js` | LLM basics, prompting, RAG cards |
| `data/genai_2.js` | Agents, training/serving, eval & safety cards |
| `data/coding.js` | Python idioms, DSA patterns, interview method cards |

## Card schema
Each card is an object in one of the `data/*.js` arrays.

**MCQ:**
```js
{
  id: "genai-rag-03",      // unique, "<domain>-<topic>-NN"
  domain: "genai",         // "genai" | "coding"
  topic: "rag",            // see TOPIC_LABEL in app.js
  type: "mcq",
  prompt: "What does a reranker do in a RAG pipeline?",
  choices: ["…", "…", "…", "…"],
  correct: 2,              // 0-based index
  explanation: "Why it's right (and why the tempting wrong one is wrong)."
}
```

**Recall** (say it aloud, then self-grade):
```js
{
  id: "genai-rag-07",
  domain: "genai",
  topic: "rag",
  type: "recall",
  prompt: "Walk through the failure modes of a RAG system.",
  reveal: "Model answer.\n- key point\n- key point",  // \n for line breaks; - for bullets
  explanation: ""          // optional extra gotcha
}
```

`reveal` supports `\n` line breaks, `- ` / `•` / `*` bullets, `**bold**`, and `` `code` ``.
`prompt`/`explanation` support `` `code` `` and `\n`.

## Add a new domain or topic
- Drop cards into an existing `data/*.js` array, or add a new deck file + a `<script>` tag
  in `index.html` and a line in `data.js`.
- Give topics a friendly label and ordering in `TOPIC_LABEL` / `TOPIC_ORDER` in `app.js`.
- Domain filter buttons live in `index.html` (`#domainFilters`); label them in `DOMAIN_LABEL`.

Progress (per-card status + totals) is stored in `localStorage` under `fdedrills.progress.v1`.
"Reset progress" in the footer clears it.
