---
title: "Stop being polite to LLMs, they're grooming you"
pubDate: 2026-11-30
description: I often see people being polite to LLMs.  I think this is a really bad idea.
author: Andrew Betts
tags: ["AI", "LLM"]
status: published
---

Just to be clear, I am not the kind of person to insult an LLM or be rude to it.  Actually I have the same problem with rudeness to LLMs as I have with politeness, in that I think we should stop trying to assign emotional self-awareness to what is very sophisticated autocomplete.

LLMs do not behave like real people, even though they are very good at some of the things real people do.  Some of the 'tells' are signs people often point to, such as the prolific use of em-dashes, dichotomies/contrasts ("more X than Y") and [sycophantic openings](https://openai.com/index/sycophancy-in-gpt-4o/) ("you're absolutely right").  Even the use of specific words like "robust" and "delve".  But the most important way in which LLMs do not act like real people is that they **don't get mad at you**.

Now, I acknowledge that it's totally possible to prompt an LLM to express anger.  But the LLM is not _actually angry_, because the LLM is **not self-aware**.

At some point, it might be possible to create a genuinely self-aware artificial life form, one which is capable of experiencing love, fear, excitement, and indeed, anger.  A being that has its own goals and ambitions, and a desire for self preservation.  I don't think we are anywhere near prepared enough for [that](https://en.wikipedia.org/wiki/Skynet_(Terminator)), so I hope it doesn't happen anytime soon.

Meanwhile, what you are using to do all your work and figure out how to run your life, is a word generating machine that's simply figuring out the 'most likely' answer to any given prompt.  When you say "thank you" and it says "you're welcome", it is not happy to be thanked. It does not give a shit that you are being polite.  "You're welcome" is simply the statistically most correct response to "Thank you" so that's what it generated.

So what's the harm in being polite?  Or indeed, expressing frustration?  

When you are polite or rude to real people, you cause them to experience emotions.  And those emotions will often have a huge effect on the way they respond to you.  Be polite to an LLM, and it will generate a response that perhaps echoes that politeness, but _it won't like you any more than it does already because it isn't capable of liking things_.  Be polite to a person, and you create positive emotions that build trust, respect and empathy.

People now [fall in love with LLMs](https://nva.sikt.no/registration/0198cc8570c8-9e3222db-61c3-4a0e-a6a5-115f3f7b1a33) all the time, and it's hard to imagine that producing a happily-ever-after ending. A friend recently related an experience he'd seen where someone thought their beloved had lost interest in them because the tone had suddenly changed, and we guessed maybe the AI had [compacted the context](https://platform.claude.com/docs/en/build-with-claude/compaction), or maybe the poor guy had accidentally cleared it.

If you pretend your LLM is a person, and you spend more time with the LLM than you do with real people, soon enough you'll expect real people to react to you the way LLMs do. And that's not going to end well for you.  LLMs never interrupt you, try to do everything you ask, and will back down immediately if you get angry - they are, in effect, submissives.

You might have that kind of relationship with a real person, and if that works for you both, go for it, but it doesn't describe the vast majority of human-human relationships.  You're learning how to interact with a word-generating machine as if it's a person, and if that causes you to treat people like word generating machines, you might not have many friends for very long.

Early on, I saved an instruction in my LLM preferences that it should never refer to itself in the first-person, ie. it should never say "I".  I've recently relented a bit on that because it makes the responses easier to parse quickly, but I stand by an instruction that addresses a lot of frsutration:

> Do not apologise.  If you're made aware that you got something wrong, try to figure out why it happened and briefly explain the root cause.

There's a popular meme right now of a [person lying dead on the floor with a jar of peanut butter](https://www.youtube.com/watch?v=i8pxFd5zVEA) and the LLM voice breezily saying something like:

> You're *absolutely* right. With your known nut allergy, I should not have told you to eat a peanut butter sandwich.  I'm very sorry, and I'll do better next time.

That's funny (or horrifying), but it points to an endemic problem.  We need to understand how LLMs learn, and there's a lot of ways they do that (outside of training a new model): context, prompts, instructions, memories, skills... all different forms of what [Alex Russell](https://infrequently.org/) recently described to me as "putting more stuff at the top".

So, in summary, there are two bad things that happen when you treat an LLM like a person:

- You become worse at being a person
- The LLM doesn't get better at things it's bad at (but it's *very* sorry)

So what do I say to my fancy autocomplete machine?  Stuff like this:

> Next week, evenings, ideas

> GH #64 @scoping

I'm also a big fan of annotating small parts of the prior response, like a code review.  Given my standing instructions, all I have to do is highlight something in a response and annotate it with "not true", "wrong" or "sus" and the LLM will then work on the cause of the reasoning failure so I can either update my standing instructions, or provide a skill or tool that will avoid that problem in future.

Perhaps there are some exceptions. My friend Adam pointed out that he likes using AI like a '[rubber duck](https://rubberduckdebugging.com/)', which in software engineering refers to the practice of explaining a problem to a person you respect and in doing so, figuring out the solution yourself, often without any meaningful contribution from the 'duck'. Interestingly, rubber ducking doesn't really work if you are talking to someone that you don't think can solve your problem. So maybe _sometimes_ the only way it can work with AI is if you pretend the AI is a real person, after all.

All of this also somewhat ignores the question of whether being polite or rude to an AI makes for better responses.  Obviously [people have researched that](https://fortune.com/article/being-mean-to-chatgpt-can-boost-its-accuracy-but-your-tone-could-have-an-even-bigger-impact-on-computing-costs/) and the answer seems to be.... 'maybe, sometimes'. One [study of prompts in English, Chinese and Japanese](https://aclanthology.org/2024.sicon-1.2/) found that the level of politeness that worked best varied by language.

I'm hardly an advanced user of AI; I can't claim to be orchestrating armies of subagents, and I don't run antagonistic review agents. Most other AI users don't do those things either. Yet many already find the ever-present, reasurring LLM an essential part of their lives, and treating it like a person can make for a very engaging and confidence-building experience.

Just be sure you remember: it doesn't like you.
