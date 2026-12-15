---
title: Footer text is too hard to read (low contrast)
labels: level 2, good first issue, accessibility
---
## What is wrong
The footer text and links are almost the same colour as the dark background. Many people cannot read them.

## Where to look
`public/style.css`, the `footer` rules.

## What it should look like
Footer text and links have a contrast ratio of at least 4.5:1 against the background. Hint: other muted text on the page uses `var(--mut)`.

## How to check
1. Run `node server.js` and open http://localhost:3000.
2. Scroll to the footer. Check the colours with your browser's inspector or a contrast checker.

## Before you start
Comment "I would like to work on this" and wait until a maintainer assigns the issue to you. In your pull request, write `Fixes #<this issue number>`.
