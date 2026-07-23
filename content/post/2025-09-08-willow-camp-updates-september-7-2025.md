---
title: willow.camp Updates September 7 2025
slug: willow-camp-updates-september-7-2025
summary: Big updates! New favicons! Multiple blogs!
date: '2025-09-08T00:20:35+00:00'
tags:
- willow-camp
- release-notes
atUri: "at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mrckrwtqby2s"
---

It's been a busy month! I took some time off for a much-needed vacation and forgot to post about willow.camp. I've worked on some fun features in the past few weeks.

## New Features

1. Favicons now use [OpenMoji](https://openmoji.org/) emojis! I think these are adorable icons. I have a few qualms with how they fit in the willow.camp design (they're all a little bottom-heavy), but it's not a deal breaker.
2. New favicon picker! You can now search for an emoji by name to pick for your blog.
3. Now you can have two blogs! You can click on the profile icon and add a second blog. I'm going to use this to document my garden and remind myself what I want to do next year.

I also fiddled around with auto-generating OG images for each blog. I wrote a script that uses your OpenMoji favicon and your blog's colours to create an Open Graph image for your blog. 

Here's what the tiled image looks like for enumerator.dev.

![willow.camp tile](/tiled_1F3D5_1200x630.png)

Ultimately, the best approach for images is to enable users to upload them instead of doing some clever auto-generation. I'm going to put this on my project board and figure out how to do it. Since storage costs me, I might need to change the license on willow.camp and start charging for image uploads.

Here is the Claude-generated summary of the last few weeks.

## Summary - August 17 - September 7, 2025

### Major Features

- **Multi-Blog Support**: Complete implementation of "Two Blogs per User" feature ([#85](https://github.com/cassiascheffer/willow_camp/commit/a33fdaa9eec42e4f9e046653886963ce2a986dcc)) - Major architectural change allowing users to have multiple blogs instead of a single-tenant structure
- **OpenMoji Favicon System**: Implemented comprehensive emoji favicon selector with search functionality using OpenMoji library ([2d13fd2e](https://github.com/cassiascheffer/willow_camp/commit/2d13fd2e318339b77cf0068a0dd0b945896e44bd))

### Improvements

- **OG Image Generation**: Added automated Open Graph image generation scripts ([29ba2359](https://github.com/cassiascheffer/willow_camp/commit/29ba2359fdd5b761d0cf995fbc3f8153e24a5c3f), [290f2372](https://github.com/cassiascheffer/willow_camp/commit/290f237256be0ff7f1ab7ddc100cbb82eef751d5))
