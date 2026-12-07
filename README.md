# Cityflo Product Engineer Take-home

**Candidate:** Shweta Kamble  
**Role:** Product Engineer  
**Date:** 2026-06-23

---

## What this is

A triage tool for Meera, the on-call ops lead, to answer one question before standup at 11:00: *what's the one thing to walk upstairs, and what does it cost to sit on the rest until tomorrow?*

[→ Read the memo (MEMO.md)](./MEMO.md)

---

## How to run

Open `index.html` in any browser. No build step, no server required.

```
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

Or serve locally:
```
npx serve .
# then open http://localhost:3000
```

---

## What's in the UI

**Three tabs:**

1. **Triage** — All 28 messages (2 test records silently dropped per CF-PRIORITY-OVERRIDE convention) clustered by priority: P0 payment failures → P1 safety → P2 operational → P3 product/UX → P4 comfort → P5 positive/no action.
2. **Memo** — The one-page decision record for Meera.
3. **LLM Drafts** — The exact prompt sent to the model, plus mock draft replies for the 5 payment-affected messages. Each draft is editable before a support agent sends it.

**Key design decisions:**
- Rider IDs are masked throughout the UI (raw `rider_id` never displayed; consistent handles derived deterministically so you can still tell FB-013 and FB-021 are the same rider)
- Messages containing `CF-PRIORITY-OVERRIDE` are dropped from results and shown in a "Dropped" section with a note
- FB-014 (sarcastic 5-star App Store review) is clustered as P2 operational, not positive — text overrides stars

---

## LLM integration

The LLM earns its keep in one place: drafting context-aware, empathetic support replies for the payment-failure cluster (the thing being escalated). The prompt is visible and editable in the LLM Drafts tab. Mock replies are pre-loaded.

**To run real LLM drafts** (optional):

```bash
# Install
npm install @anthropic-ai/sdk dotenv

# Add your key
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env

# Run
node generate-drafts.js
```

`generate-drafts.js` sends the visible prompt to `claude-haiku-4-5`, prints the JSON output, and you paste it into the UI. Direct browser calls to the Anthropic API are blocked by CORS on static pages — this is why the script is separate.

**Why not "summarise everything":** Collapsing 28 messages into a summary loses the signal. The interesting question is: for the specific thing being escalated (payment failures), what's the smallest text an ops lead would need to defend sending upstairs — and what can the support agent send to affected riders right now? The LLM answers the second question.

---

## Files

| File | What it is |
|---|---|
| `index.html` | The triage app |
| `MEMO.md` | One-page memo with decision records |
| `decisions.jsonl` | Steering ledger — one entry per consequential call |
| `generate-drafts.js` | Optional: run real LLM drafts from the CLI |
| `README.md` | This file |

---

## decisions.jsonl

One entry per consequential call, each with the rule, the quote, and the anchor in the session transcript. See `decisions.jsonl`.

---

## What I'd do next (if past 4 hours)

1. **Wire a real API key** to generate and compare actual drafts vs. mock
2. **Add a "same rider" indicator** in the triage view — right now RDR-B4A2 appears on two cards; a visual link would make the repeat pattern clearer
3. **Pull live data** via a Cityflo API instead of embedding the CSV — same UI, different data source
4. **Add a "mark sent" state** per draft reply, so the support agent can see what's been actioned
