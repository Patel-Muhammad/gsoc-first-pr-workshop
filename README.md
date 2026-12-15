# GSoC Wall: one app, two levels

A small web app for a Google Summer of Code workshop. You work on **this one app**, in **two levels**.

**Live site: https://gsoc-wall.vercel.app** (updates by itself when a pull request is merged)

Every level changes something you can **see in your browser**, and every level is a real pull request.

![The GSoC Wall](docs/app.png)

## Run it (1 minute)

You need [Node.js](https://nodejs.org) 18 or newer. There is nothing to install.

```bash
git clone https://github.com/YOUR-GITHUB-NAME/gsoc-first-pr-workshop.git
cd gsoc-first-pr-workshop
node server.js
```

Open **http://localhost:3000**. Keep it running. After each change, refresh the page.

No Node on your computer? On GitHub click **Code → Codespaces → Create**, then run `node server.js` there.

## How it works

```
 your browser            node server.js              your files
┌──────────────┐  /api   ┌────────────────┐  reads   ┌────────────────────┐
│ public/      │ ──────▶ │ server/        │ ───────▶ │ participants/*.json│
│ index, css,  │         │ participants.js│          └────────────────────┘
│ app.js       │ ◀─ uses ─ lib/gsoc.js (shared logic, also tested)
└──────────────┘
```

---

## Level 1: put your card on the wall (10 to 15 minutes)

You add one file. The back end reads it, and your card appears on the page.

1. Click **Fork** on GitHub, then clone your fork.
2. Make a branch: `git checkout -b add-YOUR-GITHUB-NAME`
3. Copy `participants/_TEMPLATE.json` to `participants/YOUR-GITHUB-NAME.json`. Fill it in.
4. Refresh http://localhost:3000. **Your card is there.**
   (If the page shows a red message, your JSON has a typo. Read the message and fix it.)
5. Commit, push, and open a pull request:
   ```bash
   git add participants/YOUR-GITHUB-NAME.json
   git commit -m "Add YOUR-GITHUB-NAME to the wall"
   git push origin add-YOUR-GITHUB-NAME
   ```

Each person adds a different file, so pull requests do not clash.

## Level 2: fix something you can see

Open the [Issues](../../issues) tab and filter by the label `level 2`. Pick one.

**Quick fixes** in `public/`: a spelling mistake, a broken link, a missing label for screen readers, text that is too hard to read.

**Bugs** in `lib/gsoc.js`. You can see all three on the page:

- The **countdown** is one day too long.
- The **stipend calculator** pays in the wrong order (it should be 45% after the midterm, 55% at the end).
- The **"Can I join?"** card says an 18 year old is not eligible.

Steps:
1. Comment: "I would like to work on this".
2. Wait until the maintainer assigns it to you.
3. Fix it, refresh the page, and open a pull request that says `Fixes #3` (use the issue number).

For the bugs, tests show them too:

```bash
npm run test:bugs
```

Use an AI tool (for example Claude Code) like a tutor:
1. Ask it what the failing test expects.
2. Ask where the bug could be, and why.
3. Make the smallest fix yourself. Understand every line.
4. Run the tests again, refresh the page, and open a pull request.

Always check a real project's AI policy before you use AI there.

---

## Run the basic tests

```bash
npm test
```

## Rules

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
