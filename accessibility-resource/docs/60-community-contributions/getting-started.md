---
title: "Getting Started: Your First Contribution"
sidebar_label: "Getting started"
description: "A step-by-step first contribution to A11YHub: fix a page in your browser, or add a new page on your computer and open a pull request."
sidebar_position: 3
hide_title: true
level: beginner
type: tutorial
status: published
content_status: current
audience:
  - developer
  - educator
  - researcher
  - designer
disability_type:
  - general

tags:
  - contribution
  - open-source
  - accessibility
topics:
  - contribution
  - onboarding
author:
  - Alexandra Arguello Saenz (https://github.com/alexarguello)
---

# Getting Started: Your First Contribution

This page walks you through a first contribution to A11YHub, one step at a time. You do not need to have contributed to an open source project before.

## Pick your path

| I want to... | What you need | Go to |
|---|---|---|
| Share a tool, a tip or my experience in my own words | A free GitHub account | [Share Your Knowledge](./share-your-knowledge.md) |
| Fix a typo, a broken link or an out-of-date fact | A free GitHub account and a web browser | [Fix a page in your browser](#fix-a-page-in-your-browser) |
| Write a new page, or make a larger change | Git, Node.js and Python on your computer | [Add a page on your computer](#add-a-page-on-your-computer) |

## Before you write

These rules apply to every page on the site.

- **Confirm every fact.** Check each link, phone number, price and claim against the organization's own page before you add it. Add the source to a "Sources" section at the end of the page.
- **If you cannot confirm something, leave it out,** or give the organization's phone number or email so readers can ask directly.
- **Write for readers in more than one country.** When you list services or laws for one country, say which country, and add resources for other regions when you can.
- **Use plain language.** Short sentences, common words, and an explanation for every technical term.
- **No medical, legal or financial advice.** Describe what exists and point to the people who can advise.
- **No emojis in headings.** Screen readers read them aloud, and the site's checks flag them.

Text you contribute is published under the site's documentation licence, [CC BY 4.0](https://github.com/alexarguello/accessibility-hub/blob/main/LICENSE-docs). Code is under the [MIT licence](https://github.com/alexarguello/accessibility-hub/blob/main/LICENSE).

## Fix a page in your browser

This is the fastest way to help. Nothing is installed on your computer.

1. Open the page you want to improve on this site.
2. Scroll to the end of the page and select **Edit this page**. GitHub opens the page's file.
3. Sign in to GitHub. If GitHub asks you to **Fork this repository**, accept. A fork is your own copy of the project, and GitHub creates it for you.
4. Make your change in the text box. The lines between the two `---` marks at the top of the file are the page's settings (the "frontmatter"). Leave them as they are unless your change is about them.
5. Select **Preview** to check your change.
6. Select **Commit changes...** and write one line that says what you changed, for example "Fix broken link to the W3C tutorial".
7. Select **Propose changes**, then **Create pull request**. A pull request asks the maintainers to add your change to the site.

Then read [What happens after you open a pull request](#what-happens-after-you-open-a-pull-request).

## Add a page on your computer

Use this path for a new page, or for a change you want to preview as it will look on the site.

### 1. Install the tools

- [Git](https://git-scm.com/install/)
- [Node.js](https://nodejs.org/), version 20 or newer. The site's automated checks use version 20.
- [Python](https://www.python.org/downloads/) 3, which runs the scripts that build the section maps.

### 2. Fork and clone the project

1. Open the [A11YHub repository](https://github.com/alexarguello/accessibility-hub) and select **Fork**.
2. Copy your fork to your computer and create a branch for your change. Replace `YOUR-USERNAME` with your GitHub user name, and give the branch a short name that describes the change.

```bash
git clone https://github.com/YOUR-USERNAME/accessibility-hub
cd accessibility-hub/accessibility-resource
git checkout -b add-my-page
npm ci
```

`npm ci` installs the site's dependencies. It can take a few minutes the first time.

### 3. Create your page

1. Choose the folder under `docs/` that fits your topic. For example, `docs/10-for-users/` is for people with disabilities and caregivers, and `docs/20-for-developers/` is for developers and designers.
2. Copy the page template into that folder, with a short file name in lowercase letters and hyphens:

```bash
cp docs/.template.md docs/20-for-developers/my-new-page.md
```

Do not name a file `_intro.md` or `index.md`. Those names are reserved for section pages.

### 4. Fill in the frontmatter

The frontmatter is the block between the two `---` marks at the top of the file. It tells the site how to classify the page. The template lists the allowed values beside each field.

- Give the page a `title` and a one-sentence `description`.
- Set `status: draft` while you are still writing. Change it to `published` when the page is complete and every fact is confirmed.
- Remove the `eta` line unless the status is `wip` or `planned`.

The [Frontmatter Guide](./FRONTMATTER_GUIDE.md) explains every field.

### 5. Write

Replace the sample section of the template with your content. Follow the rules in [Before you write](#before-you-write), and end the page with a "Sources" section.

### 6. Check your page

Run these commands from the `accessibility-resource` folder. Replace the path with the path to your page. If your computer does not recognise `python`, use `python3`.

```bash
python flatmap-tools/generate_mermaids.py
npx remark docs/20-for-developers/my-new-page.md --frail --quiet --no-stdout --use ./remark/no-heading-emojis.mjs
npx markdown-link-check --config .mlc-config.json --quiet docs/20-for-developers/my-new-page.md
npm run build
npm run serve
```

What each command does, in order:

1. Adds your page to the section maps.
2. Checks that no heading contains an emoji.
3. Checks that every link on your page answers.
4. Builds the site.
5. Shows the built site at `http://localhost:3000/accessibility-hub/`. Open your page there and read it once from start to end.

### 7. Send your change

```bash
git add docs
git commit -m "Add a page about my topic"
git push -u origin add-my-page
```

Then open your fork on GitHub, select **Contribute**, then **Open a pull request**. In the description, say what you added and where your facts come from. If your page answers an open issue, mention the issue number.

## What happens after you open a pull request

1. **Automated checks run.** They build the site, fail if an internal link is broken, and scan key pages for accessibility problems. If a check fails, open its details on the pull request page to see why. You can push more changes to the same branch to fix it.
2. **A maintainer reviews your change.** They may ask a question or suggest an edit on the pull request page.
3. **Your change is published.** When the pull request is merged, the site is rebuilt and your page goes live.

## Where to find help and ideas

- Ask a question in [GitHub Discussions](https://github.com/alexarguello/accessibility-hub/discussions).
- Look for something to work on in the [open issues](https://github.com/alexarguello/accessibility-hub/issues). Comment on an issue before you start, so two people do not do the same work.
- Read the full [contributing guide](./contributing.md) for the rules on diagrams, section pages and topics.

## Sources

- [Editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files), GitHub Docs
- [Contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project), GitHub Docs
- The commands on this page were run against the A11YHub repository in December 2026.

*Last reviewed: December 2026.*
