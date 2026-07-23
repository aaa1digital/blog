---
title: Three Memory Leak Patterns
slug: three-memory-leak-patterns
summary: This is a short blog post identifying three common patterns you
  see in memory leaks in web applications running in any language or framework.
date: '2025-07-31T19:51:51+00:00'
tags:
- performance
atUri: "at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mrckrxbjp32k"
---

## Normal Memory Usage

In a typical application, memory consumption should increase when the application boots and then stabilize. This pattern will repeat every time the application is deployed.

```
Memory
  ^
  |
  |        ███████████████████████        ████████████████████
  |  █████████████████████████████  ██████████████████████████
  |  █████████████████████████████████████████████████████████ > Time
    Boot         Stable Runtime      Deploy        Stable Runtime
```

## Gradual Leak

In an application with a gradual memory leak, the memory usage will increase sporadically. This is usually due to specific code paths that are only executed sporadically, causing memory leaks. This pattern looks like a very gradual increase in memory over time that never plateaus and gets reset every time an application is deployed. This is a challenging memory leak to identify because frequent deploys can mask it.

```
Memory
  ^
  |
  |                        ███████████                 ████████████
  |                      █████████████              ███████████████
  |                 ██████████████████           ██████████████████
  |     ██████████████████████████████  ███████████████████████████
  |     ██████████████████████████████  ███████████████████████████
  | ███████████████████████████████████████████████████████████████ > Time
    Boot    Gradual Memory Growth      Deploy    Gradual Memory Growth
```

## Spiky Memory Leak

A memory leak that causes a dramatic spike in memory will often cause the application to churn, meaning it boots up, memory increases continually, it hits the limit, it runs out of memory, and reboots. This happens over and over and over. These are very easy to identify memory leaks, although the source may be challenging to locate.

```
Memory
  ^
  |
  |            ████              ████
  |         ███████           ███████  
  |      ██████████        ██████████
  |   █████████████     █████████████
  |████████████████  ████████████████
  |██████████████████████████████████████████████ > Time
    Boot |Rapid Growth | Repeat
                     CRASH!
```