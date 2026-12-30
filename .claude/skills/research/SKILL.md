---
name: research
description: Find out whether an idea is worth building, with several independent researchers who answer the same questions. Use for every new idea, before any code.
---

The project chat, which starts the threads, gives several researchers
the same brief, each in a thread of its own and with no side to defend.
Afterwards it merges the results and shows where they differ.

These researchers aren't the `researcher` role in `.claude/agents`,
which settles the facts for a change.
If your brief makes you one of these researchers,
skip this part and follow the rest of this skill.

## What each researcher does

Don't read the other researchers' work.
Test whatever can be tested.
Give evidence for and against, say what nobody checked, and don't recommend.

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
