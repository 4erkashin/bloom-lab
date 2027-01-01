---
name: research
description: Find out whether an idea is worth building, with one researcher and a fixed list of questions. Use for every new idea, before any code.
---

The project chat plans the work and starts the thread.
A thread can't start another one.

## In the project chat

Give one thread the research brief, and no side to defend.
Put in what the owner says must be true,
for example that a preview has to open on a phone.
If that is missing and could change the answer, ask the owner first.

If the idea holds up and is more than a small fix,
write the outcome into a GitHub issue.
It needs all of these:

- **Answers:** a short one for each of the four groups of questions below,
  taken from the research.
  "Unknown, needs Bloom" is a valid answer.
- **Where it must work:** for example on a preview, opened on a phone.
- **What it needs from the owner:** for example an account or a payment,
  or "nothing".

Once the owner says yes to it, add the label `ready for dev`.
Without that label, an issue isn't ready.

```sh
gh api -X POST repos/{owner}/{repo}/issues/1/labels -f 'labels[]=ready for dev'
```

## In a thread without a research brief

Ask the project chat to start the research.

## In a thread with a research brief

Test whatever can be tested.
Give evidence for and against, say what nobody checked, and don't recommend.
Read the original of every source the decision rests on and link it.
If you only saw a summary, say so next to the claim.

The owner decides from your message, not from a file attached to it.
So the message itself says:

- whether anything is broken today, or the idea is a matter of taste,
- what speaks against the idea,
- what would stop it from being merged today.

An idea has two finish lines:

- **In the lab, which is this repo:** does the approach work for the owner?
- **In Bloom, the real product:** does it help real users?
  Where only Bloom can answer, write "unknown, needs Bloom" and don't guess.

Answer the questions in order.
If a group's answers sink the idea, stop there and say so.

1. **Is there a problem?**
   - What evidence do we already have?
   - How often does it come up?
   - How much does it hurt or cost when it happens?
   - How do people get by without it today?
   - What happens if we never build it?
2. **Do we have to build it?**
   - What has already been tried?
   - How do other products solve it?
   - What could we reuse, change or remove instead of building something new?
3. **What do we build?**
   - What do we gain if it works?
   - What is the smallest version that would still help?
   - How will people find it?
4. **How will we know?**
   Answer for the lab and for Bloom.
   - What will we measure?
   - How much use do we need before the numbers mean anything?
   - How will we tell its effect from other causes?
