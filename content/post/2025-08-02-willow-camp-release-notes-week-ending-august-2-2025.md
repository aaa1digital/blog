---
title: willow.camp Release Notes Week Ending August 2, 2025
slug: willow-camp-release-notes-week-ending-august-2-2025
summary: It was a quiet week for willow.camp. The biggest thing I did was
  to test out generating Open Graph images using a browser canvas.
date: '2025-08-02T12:43:00+00:00'
tags:
- willow-camp
atUri: "at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mrckrx6rmt2o"
---

It was a quiet week for willow.camp. The biggest thing I did was to test out generating Open Graph images using a browser canvas. I also improved logging for Honeybadger Insights, which will help me find performance issues.

## Beta Features

- Added a beta feature for auto-generating Open Graph images for RSS feeds and social media. I'm still figuring out how I want this to work before releasing it for general use.

## Improvements

- Added in-memory caching to the blog index page.
- Site map generation performance optimizations and test coverage.
- Added a few more Rack::Attack configurations for noisy bots.

## Infrastructure & Monitoring

- Logging Refactor to work better with Honeybadger Insights.
- Marksmith Editor: Fixed scroll position issues during autosave.