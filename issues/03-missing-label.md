---
title: The stipend input has no label (screen readers)
labels: level 2, good first issue, accessibility
---
## What is wrong
A screen reader cannot tell what the number field in the "Stipend calculator" card is for. It only reads "spin button".

## Where to look
`public/index.html`, the `<input id="total">` in the stipend card.

## What it should look like
The field has an accessible name, for example "Total stipend in USD". The page looks the same as before. The "Can I join?" card shows how labelled fields look.

## How to check
1. Run `node server.js` and open http://localhost:3000.
2. Open your browser's accessibility inspector, or turn on a screen reader, and select the field.
3. The name is read out.

## Before you start
Comment "I would like to work on this" and wait until a maintainer assigns the issue to you. In your pull request, write `Fixes #<this issue number>`.
