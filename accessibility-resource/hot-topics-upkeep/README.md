# Keeping Hot Topics up to date

The Hot Topics page (`/hot-topics`) is built from one file:
`src/pages/hot-topics.config.json`. Two things keep it current.

## 1. Every card has a "last reviewed" date

Each card has a `lastReviewed` date (`YYYY-MM-DD`). Visitors see it on the card
as "Reviewed 30 Dec 2026".

A card counts as reviewed on a day only when all of this was checked that day:

1. The card's link opens a finished page (not Draft, In progress or Planned), and
   the heading it points to still exists.
2. The page still covers what the card's label promises.
3. The facts on the page that can change (prices, product names, dates, laws,
   phone numbers, statistics) match their source today.
4. The outside links on the page still open the right thing.

Then set that card's `lastReviewed` to the day you checked. Never change a date
without doing the check.

What watches the dates:

- **Pull requests** (`ci-checks.yml`) fail when a card has no date, a badly
  written date or a date in the future. An old date does not fail a pull request.
- **Every Monday** (`hot-topics-review.yml`) cards older than `reviewAfterDays`
  (90) are listed in the GitHub issue "Hot Topics cards due for review". The
  issue closes itself when no card is due.

Check by hand: `npm run check:hot-topics`. Tests: `npm run test:hot-topics`.

## 2. The weekly scan

Once a week a scheduled Claude task reads the sources in `sources.json`, looks
for news that belongs on Hot Topics, rechecks cards that are due, and opens
**one pull request** with what it proposes. Nothing goes live until the pull
request is merged by a person. These are its rules. A person doing the scan
by hand follows the same ones.

### What may be proposed

- **Recheck a due card.** Do the four checks above. If all pass, set the date.
  If a fact on the page is out of date, fix it on the page, with its source.
- **Update a card** whose page, label or link no longer fits.
- **Remove a card** whose topic is gone (product closed, rule withdrawn). Say why.
- **Add a card**, at most two per week, only when the site already has a
  finished page for it, or the same pull request adds that page. A card never
  links to a page that is not finished.

### Rules for every fact

- Open the source yourself, that day. Do not write anything from memory.
- Use the organization's own page (the standards body, the government, the
  maker of the product), not a news article about it.
- Put the source address and the date you opened it next to each change in the
  pull request text.
- When a fact cannot be confirmed, do not state it. Give the provider's phone
  number or email instead, so readers can ask them directly, and say in the
  pull request what could not be confirmed.
- Do not write as if every reader is in the United States. When a rule,
  price or service differs by country, say which country it is for, and give
  the European equivalent when there is one.
- Follow the site's writing style: plain language, short sentences.

### What the scan must not do

- Merge, push to `main`, or change anything outside the pull request.
- Change a `lastReviewed` date without doing the check.
- Add a source to `sources.json` without opening it. To suggest a new source,
  list it in the pull request text instead.

### The pull request

- One per week, on a branch named `hot-topics-scan-YYYY-MM-DD`. If last week's
  is still open, add to it instead of opening a second one.
- If nothing needs to change, open nothing.
- The text lists, per card: what changed, why, the source address and the date
  it was opened. It ends with "Could not confirm", even when that list is empty.
- Before opening it, run `npm run test:hot-topics`, `npm run check:hot-topics`
  and `A11YHUB_STRICT_LINKS=true npm run build` (after the three generators in
  `flatmap-tools/`), and say in the text that they passed.

## Sources

`sources.json` lists the sources, with the day each address was last opened and
confirmed. Each scan confirms the addresses again and updates that day. A source
that no longer opens is reported in the pull request, not silently dropped.
