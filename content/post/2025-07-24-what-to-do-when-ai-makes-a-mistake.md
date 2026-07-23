---
title: What to do When AI Makes a Mistake
slug: what-to-do-when-ai-makes-a-mistake
summary: Anticipating errors is as much a part of working with humans as
  it is working with AI.  The quicker you are at catching mistakes, the more accurate
  the LLM will become.
date: '2025-07-24T15:31:00+00:00'
tags:
- ai
atUri: "at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mrckrxp4zi24"
---

Reading Sean Goedecke's post "[Do not yell at the language model](https://www.seangoedecke.com/do-not-yell-at-the-language-model/)", my first reaction was, "Don't...what?"

I don't yell at people. Why would I yell at a non-sentient tool? That's like yelling at the sledgehammer you dropped on your foot.

There is a good bit of truth in his post:

> So what should you do when an AI model makes a big mistake? I recommend correcting it as matter-of-factly as possible and trying to briskly move on. If you haven’t yet built up a lot of context in the conversation, it might be worth starting over entirely. The best approach - only offered by some AI tools - is to go back to the point in the conversation right before the mistake was made and head it off by updating your previous message.

Just start over! Treat mistakes as opportunities to set better guidelines. The quicker you are at catching mistakes, the more accurate the LLM will become.

Here are a few things I do when working with LLMs:

- One small task per chat. I know some people build up extensive context in a long chat, but if I don't catch a mistake, the % of incorrect context can compound over time.
- When the LLM or I are stuck, ask it what we are stuck on and ask it to summarize possible solutions.
- Try one solution at a time. Sometime in the same chat. Sometimes in a new chat. Depending on how long your chat has gone on.
- Verify the proposed solutions and problem space by looking at the code. Sometimes you'll catch something the LLM misunderstood. Other times, you'll learn something you had misunderstood! 
- Find docs to help focus the LLM's attention.
- *Write Docs*. This is so important. Once you've solved something, write the documentation in a `docs/` directory and reference it in later chats for similar problems. 

Agents don't have intent. They don't even have all the context. They can miss things. Treat the agents' work as directionally correct. Verify implementation details.

To work quickly with LLMs, you need to understand the language, system, and tools you're working with so that you can get the agent back on track when it inevitably drifts.

One last note about agents making mistakes. We all make mistakes! The best part of working with an LLM is that it can make mistakes quickly, and you can redirect those mistakes. The faster the LLM makes mistakes, the quicker you can refine the task and complete the work.

Anticipating errors is as much a part of working with humans as it is working with AI. 