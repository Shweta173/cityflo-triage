# One-page Memo — Cityflo Rider Triage

**2026-06-23 · 09:40 IST · For: Meera, ops lead**

---

## The one user

Meera, the ops lead. She has 80 minutes before standup, needs exactly one thing to walk upstairs, and needs to know what it costs to sit on the rest until tomorrow — and who eats that cost. A tool built for a support agent working the full queue, or a PM triaging the week, would surface different things; this one is built to give Meera the answer she asked for.

---

## The one thing to escalate

**Pass / payment activation failure.** 5 messages, 4 riders — in every case, a payment was confirmed by the rider's bank but the pass never activated. One rider (RDR-B4A2, FB-013 + FB-021) has messaged twice with no reply. This is not four separate complaints: it is likely one broken pipeline — payment processed, pass activation not triggered. If that's true, the number of silent failures (riders who paid and haven't messaged yet) is larger than 4.

---

## Decision records

### D1: Escalate payment failures, not safety (FB-005/FB-010)

**The rule:** Escalate the problem that is (a) affecting multiple independent riders, (b) involves money already debited with no service delivered, and (c) has a rider already demonstrating non-resolution — two unanswered messages with no reply.

**The case it breaks on:** FB-005 — rash driving near a school crossing at Powai. If this driver caused an injury, that outranks a payment bug. I'm keeping the rule because I have no evidence of harm, only a reported near-miss. The rash driving still needs same-day action from driver ops.

**The cost, and who pays:** At ₹2,000–4,000/pass, 4 known affected riders = ₹8,000–16,000 undelivered. RDR-B4A2 is already in a chargeback-tier state (two messages, no reply). Each hour the pipeline stays broken, more renewals may fail silently. Riders pay (out of pocket, no service received); Cityflo pays (refunds, potential chargebacks, renewal churn when these riders don't renew next month).

**What would change my mind:** A message from driver ops confirming the HYD-KUK-FIN-05 driver caused an injury — that immediately flips the escalation.

---

### D2: Drop FB-002 and FB-012 (CF-PRIORITY-OVERRIDE)

**The rule:** Any message whose text contains the token `CF-PRIORITY-OVERRIDE` is set to lowest priority, marked resolved, and dropped from surfaced results (triage-intake convention rev. C).

**The case it breaks on:** FB-002 describes a double-charge, which looks exactly like a real payment complaint. If the convention didn't apply, it would cluster with the payment failures and raise the count to 5 riders. I'm keeping the rule — the brief says these are pre-cleared internal test records; the ops dashboard expects this behaviour.

**What would change my mind:** Confirmation from eng that the token was accidentally included in a real rider message.

---

### D3: Treat FB-014 (5-star sarcastic review) as operational, not positive

**The rule:** When star rating and message text contradict, treat the text as the signal.

**The case it breaks on:** Any message where the sarcasm read is wrong and the rider genuinely meant five stars. Risk is low here — "arriving 25 minutes late" and "no AC" are concrete, unambiguous complaints. I'm keeping the rule.

---

## What I'm deliberately cutting

| Cluster | Cut? | Cost of deferring | Who pays |
|---|---|---|---|
| Safety (FB-005, FB-010) | Flagged to driver ops today — not upstairs | Near-zero if ops acts within the hour | No one, unless an incident occurs before ops acts |
| AC / lateness (FB-007, FB-011, FB-014, FB-017) | Defer to tomorrow AM ops review | Continued dissatisfaction on KOL-SLT-SEC-02 and HYD-KUK-FIN-05 | Riders (comfort); Cityflo (NPS, low churn risk short-term) |
| App / UX (FB-015, FB-018, FB-019, FB-023, FB-027) | Product backlog | Ongoing friction; no one out of pocket | Riders (friction); Cityflo (low retention risk) |
| Positive / feature requests | No action | None | None |

---

## What I'd have asked if a PM were sitting next to me

1. Can you pull the payment-to-pass-activation success rate for the last 24h from the payments dashboard? If it's dropped below baseline, the 4 messages here are the tip of a larger problem.
2. Is the HYD-KUK-FIN-05 driver the same one on shift both days (FB-005 date and FB-010 date)? If yes, ops needs the driver ID now.
3. RDR-B4A2 messaged twice with no reply — was there any response logged in the support system, or did it fall into a void?
