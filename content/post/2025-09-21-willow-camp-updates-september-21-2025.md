---
title: willow.camp Updates September 21, 2025
slug: willow-camp-updates-september-21-2025
summary: ''
date: '2025-09-21T12:58:00+00:00'
tags:
- willow-camp
- release-notes
atUri: "at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mrckrwlkeu2f"
---

Quiet on the updates this week. I could rename "Major Features" to "Major Worries" because I've spent more time worrying about how images should work than testing them with real users!

I enabled image uploads on the [marksmith](github.com/avo-hq/marksmith) text editor this week, and a few people tested it out for me. Turns out marksmith doesn't work how I thought it would with images. Image uploads are still enabled, but I'm going back to the drawing board with the editor UI and media management.

## Major Features

- Image storage and processing functionality with Active Storage integration, direct uploads, and automatic image processing
- I heard you like willow.camp. How about deleting willow.camp? You can now delete your blog and account if you'd like. This will delete all your data and is irreversible. The option is there if you need it.

## Improvements

- Enhanced navigation to only show blog title or subdomain in menu
- Updated testing configuration for quieter pre-commit output
- Removed social_share_image functionality

## Security & Dependencies

- Updated JavaScript dependencies
- Updated Ruby gem dependencies
- Added new license file