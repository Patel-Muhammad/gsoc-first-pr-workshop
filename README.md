# GSoC First Pull Request Workshop

A small practice repository for the Google Summer of Code workshop.
You will fork it, make a change, and open a pull request. The maintainer reviews and merges it.

## Challenge 1: your first pull request (10 to 15 minutes)

1. Click **Fork** on GitHub.
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR-GITHUB-NAME/gsoc-first-pr-workshop.git
   cd gsoc-first-pr-workshop
   ```
3. Make a branch:
   ```bash
   git checkout -b add-YOUR-GITHUB-NAME
   ```
4. Copy `participants/_TEMPLATE.md` to `participants/YOUR-GITHUB-NAME.md`. Fill it in.
5. Commit and push:
   ```bash
   git add participants/YOUR-GITHUB-NAME.md
   git commit -m "Add YOUR-GITHUB-NAME to participants"
   git push origin add-YOUR-GITHUB-NAME
   ```
6. Open a pull request. Fill in the template.

Each person adds a different file, so pull requests do not clash.

## Challenge 2: fix a good first issue

Open the [Issues](../../issues) tab. Filter by the label `good first issue`.
1. Comment on one issue: "I would like to work on this".
2. Wait until the maintainer assigns it to you.
3. Fix it, and open a pull request that mentions the issue (for example `Fixes #3`).

## Challenge 3: bug hunt with AI

The small app in `gsoc_helper/` has 3 bugs on purpose. Tests show them:

```bash
python3 -m unittest tests.test_bug_hunt -v
```

Use an AI tool (for example Claude Code) like a tutor:
1. Ask it to explain what the failing test expects.
2. Ask where the bug could be, and why.
3. Make the smallest fix yourself. Make sure you understand every line.
4. Run the tests again, then open a pull request.

Always check a real project's AI policy before you use AI there.

## Run the basic tests

```bash
python3 -m unittest tests.test_basic -v
```

No install is needed. You only need Python 3.9 or newer.

## Rules

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
