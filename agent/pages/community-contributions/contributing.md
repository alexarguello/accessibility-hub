# Contributing to A11YHub

Thank you for your interest in contributing. A11YHub aims to be a reliable, well-organized and easy-to-use resource for people with disabilities, caregivers, developers, designers, educators and advocates. It grows through people who share what they know.

## Choose how you want to help

- **I want to share in my own words.** No technical skills needed. You fill in one form, and a reviewer turns it into a page and credits you. Go to [Share Your Knowledge, No Technical Skills Needed](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/share-your-knowledge/).
- **I want to make my first change to a page.** Follow [Getting Started: Your First Contribution](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/getting-started/), a step-by-step tutorial.
- **I want to interview someone and share their experience.** Use the [Testimony Interview Template](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/interview-template/).
- **I know Git and Markdown and want the rules.** Keep reading. This page is the reference.

## Find something to work on

### What the hub needs most

- **Pages still in draft.** Unfinished pages carry a label in the menus and on the page. Each one is an invitation to finish it.
- **Reviews and comparisons** of assistive tools, written by people who use them.
- **Tutorials** that take a reader from start to finish on one task.
- **Case studies** of accessibility work in a real product, including what went wrong.
- **Testimonies and user interviews.** See the [Testimony Interview Template](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/interview-template/).
- **Research on AI tools for accessibility**: what they do well, and where they fail.
- **Training material** that teaches people with disabilities to use the accessibility features of everyday software.
- **Tests and fixes for the site itself.** The site should meet the standards it describes.

### Where to look

- [Open issues on GitHub](https://github.com/alexarguello/accessibility-hub/issues) list the pages and fixes that are wanted, each with its tasks. This is the project's to-do list. Comment on an issue to claim it before you start.
- The [contributor dashboard](https://alexarguello.github.io/accessibility-hub/docs/contribute/) lists pages whose authors have asked for help or for a review, and pages published recently.
- [Unmet Needs and Future Possibilities](https://alexarguello.github.io/accessibility-hub/docs/unmet-needs/unmet-needs/) describes problems that no tool solves well yet, for people who want to build or research something new.
- Have an idea that is not on any list? [Open an issue](https://github.com/alexarguello/accessibility-hub/issues/new/choose) or start a thread in [GitHub Discussions](https://github.com/alexarguello/accessibility-hub/discussions).

## Content rules

These rules apply to every page.

1. **Confirm every fact before it is published.** Check each link, phone number, price and claim against the organization's own page. List what you used in a "Sources" section at the end of the page.
2. **If a fact cannot be confirmed, leave it out,** or give the organization's phone number or email so readers can contact it directly.
3. **Write for readers in more than one country.** Say which country a service or a law belongs to, and add resources for other regions when you can.
4. **Use plain language.** Avoid jargon, explain technical terms, and write for all skill levels.
5. **No medical, legal or financial advice.** Describe what exists, and point to the people who can advise.
6. **Write accessible pages.** Use headings in order, lists, descriptive link text, and a text alternative for every image.
7. **Test what you recommend.** If you describe a tool or a technique, try it first.

### Emojis

- Headings, menu labels and main link labels must be plain text, with no emojis. The site build removes emojis from headings, and the heading check in [Check your page locally](#4-check-your-page-locally) reports them.
- You may use an emoji in body text now and then, but never as the only carrier of meaning. Always write the meaning in words too.
- In MDX files, hide a decorative emoji from screen readers with `<span aria-hidden="true">🙂</span>` next to visible text.
- Do not use emojis in diagram labels.

## How to add or edit a page

### 1. Choose the place

- Browse `docs/` to find the folder that fits your topic.
- Copy [`docs/.template.md`](https://github.com/alexarguello/accessibility-hub/blob/main/accessibility-resource/docs/.template.md) as the starting point for a new page.
- Give the file a short name in lowercase letters and hyphens, such as `screen-readers.md`.

:::warning
Do not name a file `_intro.md` or `index.md`. These names are reserved for section pages. Do not edit by hand any `index.md`, `docs/full-sitemap.md` or `docs/00-about/legend.md`. They are generated.
:::

### 2. Write the frontmatter

The frontmatter is the YAML block at the top of every Markdown file. The site uses it to classify the page, to build the section maps, and to label pages that are not finished.

The required fields are `title`, `description`, `level`, `type`, `status`, `content_status`, `audience` and `disability_type`. The most important ones:

- `title`: a short, descriptive name, such as "Introduction to ARIA".
- `description`: one sentence, about 160 characters, on what the page answers and for whom.
- `type`: the kind of content, such as `overview`, `guide`, `tutorial`, `reference` or `checklist`.
- `level`: `beginner`, `intermediate`, `advanced` or `expert`.
- `status`: `draft`, `wip`, `published` or `planned`.

The [Frontmatter Guide](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/FRONTMATTER_GUIDE/) lists every field and its allowed values. The [Topics Guide](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/TOPICS_GUIDE/) lists the topics in use.

### 3. Write the page

Follow the [content rules](#content-rules). End the page with a "Sources" section.

#### Diagrams

You can add a Mermaid diagram in a fenced `mermaid` code block. A diagram must never be the only place the information lives:

- Write the same content as a numbered list or a table **before** the diagram, and say that the diagram repeats it.
- Give the diagram an `accTitle:` and an `accDescr:` line so screen readers announce what it is.

### 4. Check your page locally

Run these from the `accessibility-resource` folder before you open a pull request. If your computer does not recognise `python`, use `python3`.

```bash
npm ci
python flatmap-tools/generate_mermaids.py
npx remark docs/your-folder/your-page.md --frail --quiet --no-stdout --use ./remark/no-heading-emojis.mjs
npx markdown-link-check --config .mlc-config.json --quiet docs/your-folder/your-page.md
npm run build
npm run serve
```

- The generator adds your page to the section maps. Run it again after you add or rename a page.
- The `remark` command checks that no heading contains an emoji.
- The link check reports dead links, including links to other websites. Fix them before you submit.
- `npm run serve` shows the built site at `http://localhost:3000/accessibility-hub/`. Open your page and read it once.

### 5. Open a pull request

- Start a new branch from `main` for each change, and open the pull request against `main`.
- Keep one change per pull request. Small pull requests are reviewed faster and are easier to trace later.
- In the description, summarize what you changed and why, and mention any related issue or discussion.

## What the automated checks do

These checks run on every pull request to `main`:

- **Site build.** The build fails if a link to another page of the site is broken.
- **End-to-end tests and accessibility scan.** The scan runs axe on key pages in the light and dark themes. Any WCAG A or AA violation it finds fails the check.

Both must pass before a pull request is merged. When it is merged, the site is published.

Some things are not checked automatically, so check them yourself:

- **Links to other websites.** Checking every page takes about 40 minutes, so maintainers run the full link check by hand from the repository's Actions tab. Check your own page with the command in step 4.
- **Emojis in headings.** Run the `remark` command in step 4.
- **Frontmatter.** Compare yours with the [Frontmatter Guide](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/FRONTMATTER_GUIDE/): the required fields are present and use the allowed values, and optional fields appear only when they are relevant.

## Section pages (`_intro.md`)

Each folder in `docs/` can have an `_intro.md` as its landing page.

- Keep it short and clear: two or three paragraphs.
- Say what the section is for and who it is for, and point to the pages in it.
- The generated section map appears below your text, so the text should make sense on its own.

## Topics and prefixes

Use consistent `topics` so pages can be found and grouped.

- General categories, such as `accessibility`, `assistive-technology`, `visual-impairment`, `design-principles` and `standards`.
- Tools take the prefix `tool:`, such as `tool:JAWS`, `tool:NVDA`, `tool:VoiceOver`, `tool:Narrator` and `tool:Orca`.
- Providers take the prefix `provider:`, such as `provider:freedom-scientific`, `provider:microsoft`, `provider:apple` and `provider:nv-access`.

Be as specific and accurate as you can. The [Topics Guide](https://alexarguello.github.io/accessibility-hub/docs/community-contributions/TOPICS_GUIDE/) has the full list.

## Planned and in-progress pages

If your page is not finished, set its `status` to `planned` or `wip` and add an `eta` line with the date you expect to finish.

- It prevents two people from writing the same page.
- Maintainers and other contributors can follow progress or offer help.

When the page is complete, set the status to `published` and remove the `eta` line. If you can no longer finish a page, say so on its issue or pull request so someone else can take it.

## Licence

Text is published under [CC BY 4.0](https://github.com/alexarguello/accessibility-hub/blob/main/LICENSE-docs). Code is under the [MIT licence](https://github.com/alexarguello/accessibility-hub/blob/main/LICENSE). Contributions are published under these licences.

Thank you for helping make A11YHub a trusted, inclusive and useful resource.

*Last reviewed: December 2026.*

Source: https://alexarguello.github.io/accessibility-hub/docs/community-contributions/contributing/
