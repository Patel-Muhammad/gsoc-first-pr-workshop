# GSoC Helper: one app, three levels

A tiny command line app, made for a Google Summer of Code workshop.
You will work on **this one app**, in **three levels**. Each level is a real pull request.

```bash
python3 -m gsoc_helper wall            # who joined (Level 1)
python3 -m gsoc_helper days-until 2027-03-30
python3 -m gsoc_helper stipend 3000    # the 2 payments
python3 -m gsoc_helper eligible 18 0
python3 -m gsoc_helper size medium
```

You only need Python 3.9 or newer. No installs.

---

## Level 1: put yourself in the app (10 to 15 minutes)

You add one file. The app's `wall` command then shows your name.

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
5. Check it worked:
   ```bash
   python3 -m gsoc_helper wall
   ```
6. Commit and push:
   ```bash
   git add participants/YOUR-GITHUB-NAME.md
   git commit -m "Add YOUR-GITHUB-NAME to participants"
   git push origin add-YOUR-GITHUB-NAME
   ```
7. Open a pull request. Fill in the template.

Each person adds a different file, so pull requests do not clash.

## Level 2: fix a small issue

Open the [Issues](../../issues) tab and filter by the label `level 2`. These are small: a typo, a link, a docstring, a test.
1. Comment on one issue: "I would like to work on this".
2. Wait until the maintainer assigns it to you.
3. Fix it and open a pull request that mentions the issue (for example `Fixes #3`).

## Level 3: find a real bug with AI

The app has 3 bugs on purpose. The tests show them:

```bash
python3 -m unittest tests.test_bug_hunt -v
```

Use an AI tool (for example Claude Code) like a tutor:
1. Ask it to explain what the failing test expects.
2. Ask where the bug could be, and why.
3. Make the smallest fix yourself. Understand every line.
4. Run the tests again, then open a pull request. The issues with the label `level 3` match these bugs.

Always check a real project's AI policy before you use AI there.

---

## Run the basic tests

```bash
python3 -m unittest tests.test_basic -v
```

## Rules

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
