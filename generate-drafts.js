// generate-drafts.js
// Run: node generate-drafts.js
// Requires: ANTHROPIC_API_KEY in .env, npm install @anthropic-ai/sdk dotenv

require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const prompt = `You are a support agent at Cityflo, a premium daily-commute bus service in India.

The following riders have reported that their monthly pass payment was debited but their pass was not activated. For each message, draft a brief, empathetic reply (2–3 sentences) that:
- Acknowledges the specific issue without being dismissive
- States clearly what will happen next and by when
- Does not make promises the support agent cannot keep
- References the message id (not the raw rider id) in your internal tracking

Rider messages (id | route | message):
FB-003 | KOL-SLT-SEC-02 | "UPI payment went through but my pass still shows as inactive. I need it for tomorrow's commute."
FB-008 | MUM-THN-POW-03 | "I requested a refund for a missed ride 5 days ago and still haven't received it. Can someone please check?"
FB-013 | KOL-SLT-SEC-02 | "I renewed my monthly pass yesterday evening. Amount was debited from my bank but the app still shows pass as expired."
FB-021 | KOL-SLT-SEC-02 | "I already messaged about this twice. My monthly pass renewal amount was debited but the pass is still not active. No one has replied. This is really frustrating."
FB-024 | MUM-THN-POW-03 | "I renewed my pass and was charged. The app shows no active pass. This also happens on my second route. Is this a known issue?"

Output as a JSON object with message ids as keys:
{ "FB-003": "...", "FB-008": "...", "FB-013": "...", "FB-021": "...", "FB-024": "..." }
Only the JSON object, no preamble.`;

async function main() {
  const msg = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = msg.content[0].text;
  console.log('--- LLM output ---');
  console.log(text);

  try {
    const parsed = JSON.parse(text);
    console.log('\n--- Parsed drafts ---');
    for (const [id, draft] of Object.entries(parsed)) {
      console.log(`\n${id}:\n${draft}`);
    }
  } catch {
    console.log('\n(Could not parse as JSON — raw output above)');
  }
}

main().catch(console.error);
