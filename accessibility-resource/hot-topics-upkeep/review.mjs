#!/usr/bin/env node
// Checks the "last reviewed" date of every Hot Topics card.
//
//   node hot-topics-upkeep/review.mjs
//       Fails (exit 1) when a card is malformed: missing or invalid date, a
//       date in the future, an unknown type, a duplicate. Cards that are due
//       for a recheck are listed but do not fail: an old card is a reminder,
//       not a broken build.
//
//   node hot-topics-upkeep/review.mjs --report due.md
//       Also writes the list of due cards to due.md, as the text of a GitHub
//       issue. Nothing is written when no card is due.
//
// Card data: src/pages/hot-topics.config.json. Process: README.md, next to this file.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
export const CONFIG_PATH = path.join(here, '..', 'src', 'pages', 'hot-topics.config.json');

export const TYPES = ['tool', 'concept', 'protocol', 'use'];
const DAY_MS = 24 * 60 * 60 * 1000;

/** "2026-12-30" -> UTC timestamp, or NaN when it is not a real calendar date. */
export function parseDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const time = Date.parse(`${value}T00:00:00Z`);
  // Date.parse accepts 2026-02-31 and rolls it over; reject that.
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== value) return NaN;
  return time;
}

/** Whole days between a card's date and today (both UTC). */
export function ageInDays(lastReviewed, today) {
  return Math.floor((parseDate(today) - parseDate(lastReviewed)) / DAY_MS);
}

/** Problems that must be fixed before the page is published. Empty when fine. */
export function validate(config, today) {
  const errors = [];
  if (!Number.isInteger(config.reviewAfterDays) || config.reviewAfterDays < 1) {
    errors.push('"reviewAfterDays" must be a whole number of days, 1 or more.');
  }
  if (!Array.isArray(config.topics) || config.topics.length === 0) {
    errors.push('"topics" must be a list with at least one card.');
    return errors;
  }
  const seen = new Set();
  config.topics.forEach((topic, i) => {
    const name = topic.label ? `"${topic.label}"` : `card ${i + 1}`;
    if (!topic.label) errors.push(`${name}: "label" is missing.`);
    if (!TYPES.includes(topic.type)) errors.push(`${name}: "type" must be one of ${TYPES.join(', ')}.`);
    if (!topic.link) errors.push(`${name}: "link" is missing.`);
    if (topic.label && seen.has(topic.label)) errors.push(`${name}: appears more than once.`);
    seen.add(topic.label);
    if (topic.lastReviewed === undefined) {
      errors.push(`${name}: "lastReviewed" is missing. Add the date you last checked this card, as YYYY-MM-DD.`);
    } else if (Number.isNaN(parseDate(topic.lastReviewed))) {
      errors.push(`${name}: "lastReviewed" is "${topic.lastReviewed}", which is not a date in the form YYYY-MM-DD.`);
    } else if (parseDate(topic.lastReviewed) > parseDate(today)) {
      errors.push(`${name}: "lastReviewed" is ${topic.lastReviewed}, which is in the future.`);
    }
  });
  return errors;
}

/** Cards whose last review is older than reviewAfterDays, oldest first. */
export function dueCards(config, today) {
  return config.topics
    .filter((topic) => !Number.isNaN(parseDate(topic.lastReviewed)))
    .map((topic) => ({ ...topic, age: ageInDays(topic.lastReviewed, today) }))
    .filter((topic) => topic.age > config.reviewAfterDays)
    .sort((a, b) => b.age - a.age);
}

/** Text of the GitHub issue that lists the due cards. */
export function issueBody(due, config, siteUrl) {
  const lines = [
    `These Hot Topics cards were last reviewed more than ${config.reviewAfterDays} days ago. Please recheck them.`,
    '',
    '| Card | Last reviewed | Days ago | Opens |',
    '|---|---|---|---|',
    ...due.map((t) => `| ${t.label} | ${t.lastReviewed} | ${t.age} | ${siteUrl}${t.link} |`),
    '',
    'For each card: open the page, check that it is still correct and its links work, then set the',
    'card\'s `lastReviewed` to the day you checked it in `accessibility-resource/src/pages/hot-topics.config.json`.',
    'The steps are in `accessibility-resource/hot-topics-upkeep/README.md`.',
    '',
    'This issue is updated every week and can be closed once no card is listed.',
    '',
    // Lets the workflow tell whether the list changed since the last run.
    `<!-- due-cards: ${due.map((t) => t.label).join(' | ')} -->`,
  ];
  return lines.join('\n') + '\n';
}

function main() {
  const args = process.argv.slice(2);
  const reportIndex = args.indexOf('--report');
  const reportPath = reportIndex >= 0 ? args[reportIndex + 1] : null;
  const today = process.env.HOT_TOPICS_TODAY || new Date().toISOString().slice(0, 10);
  const siteUrl = process.env.HOT_TOPICS_SITE_URL || 'https://alexarguello.github.io/accessibility-hub';

  const config = JSON.parse(readFileSync(CONFIG_PATH, 'utf8'));
  const errors = validate(config, today);
  if (errors.length > 0) {
    console.error(`Hot Topics cards: ${errors.length} problem(s) in src/pages/hot-topics.config.json`);
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }

  const due = dueCards(config, today);
  console.log(`Hot Topics cards: ${config.topics.length} checked, ${due.length} due for review (older than ${config.reviewAfterDays} days).`);
  for (const t of due) console.log(`  - ${t.label}: last reviewed ${t.lastReviewed}, ${t.age} days ago`);

  if (reportPath && due.length > 0) {
    writeFileSync(reportPath, issueBody(due, config, siteUrl));
    console.log(`Report written to ${reportPath}`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
