---
title: The FAQ link in the footer is broken
labels: level 2, good first issue
---
## What is wrong
One link in the footer goes to a "404 not found" page.

## Where to look
`public/index.html`, the footer at the bottom.

## What it should look like
Every footer link opens a real page. The FAQ link opens the official GSoC FAQ: https://developers.google.com/open-source/gsoc/faq

## How to check
1. Run `node server.js` and open http://localhost:3000.
2. Scroll down and click each footer link.

## Before you start
Comment "I would like to work on this" and wait until a maintainer assigns the issue to you. In your pull request, write `Fixes #<this issue number>`.
