import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './HotTopics.module.css';
import config from './hot-topics.config.json';
import { StatusBadge, statusLabel, useDocStatus, isUnfinished } from '../components/DocStatus';

const { topics } = config;

const types = ['tool', 'concept', 'protocol', 'use'];

const categoryText = {
  tool:     'Tool',
  concept:  'Concept',
  protocol: 'Protocol',
  use:      'Use Case',
};

// Shape + border description mirrors the mermaid visual language.
// Both shape AND border pattern encode the type — never color alone (WCAG 1.4.1).
const shapeDescription = {
  tool:     'rectangle · solid border',
  concept:  'pill · dashed border',
  protocol: 'double border · dotted',
  use:      'flag shape · dashed border',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * "2026-12-30" -> "30 Dec 2026". Day first with the month as a word, so the
 * date reads the same way in Europe and the US. Built from the text itself:
 * a Date object would shift the day in some time zones.
 */
function formatReviewed(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/**
 * One topic card. Says so, in text, when the page it opens is not finished,
 * and shows the date the card was last checked (lastReviewed in the config).
 */
function TopicCard({ topic }) {
  const status = useDocStatus(topic.link);
  const unfinished = isUnfinished(status);
  const reviewed = formatReviewed(topic.lastReviewed);
  return (
    <Link
      to={topic.link}
      className={`${styles.topicTag} ${styles[`topic-${topic.type}`]}`}
      // The name must contain the visible text, badge included (WCAG 2.5.3 Label in Name).
      aria-label={`${categoryText[topic.type]}: ${topic.label}${unfinished ? ` ${statusLabel(status)} (not finished yet)` : ''} Reviewed ${reviewed}`}
    >
      <span className={styles.topicLabel}>{topic.label}</span>
      {unfinished && (
        <>
          {' '}
          <StatusBadge status={status} />
        </>
      )}
      {/* The space keeps the label and the date apart in the link's text. */}
      {' '}
      <span className={styles.topicReviewed}>
        Reviewed <time dateTime={topic.lastReviewed}>{reviewed}</time>
      </span>
    </Link>
  );
}

export default function HotTopicsPage() {
  const [activeFilters, setActiveFilters] = useState([]);

  const isFiltered = activeFilters.length > 0;

  const visibleTopics = isFiltered
    ? topics.filter(topic => activeFilters.includes(topic.type))
    : topics;

  const filterContext = isFiltered
    ? `Showing ${visibleTopics.length} of ${topics.length} topics. Filtered by: ${activeFilters.map(type => categoryText[type]).join(', ')}`
    : `Showing all ${topics.length} topics`;

  const toggleFilter = (type) => {
    setActiveFilters(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const hasActiveFilter = activeFilters.length > 0;

  return (
    // Layout supplies the navigation bar, skip link, search, footer and page title.
    <Layout
      title="Hot Topics in Accessibility and AI"
      description="The most requested accessibility and AI topics on A11YHub. Filter by tools, concepts, protocols and use cases."
    >
    <main className={styles.hotTopics}>
      <div className={styles.container}>
        <h1 className={styles.header}>
          <span className={styles.hotWord}>Hot</span> Topics in Accessibility &amp; AI
        </h1>
        <p>Click a topic to learn more. Filter by category — button shape and border match the card style. Topics marked Draft, In progress or Planned are not finished yet. Each card shows the date we last checked it.</p>

        {/* Filter Buttons — also serve as the visual legend for card shapes */}
        <div role="group" aria-label="Filter topics by category" className={styles.filterGroup}>
          {types.map(type => (
            <button
              key={type}
              onClick={() => toggleFilter(type)}
              aria-pressed={activeFilters.includes(type)}
              className={[
                styles.filterButton,
                styles[`${type}Filter`],
                activeFilters.includes(type) ? styles.active : '',
                hasActiveFilter && !activeFilters.includes(type) ? styles.inactive : '',
              ].filter(Boolean).join(' ')}
              aria-label={`Filter by ${categoryText[type]} (${shapeDescription[type]})`}
            >
              {activeFilters.includes(type) && (
                <span aria-hidden="true" className={styles.filterCheck}>&#10003;</span>
              )}
              <span className={styles.filterText}>{categoryText[type]}</span>
            </button>
          ))}
        </div>

        {/* Filter status — visible to all, announced by screen readers on change */}
        <div id="filter-context" className={styles.filterStatus} aria-live="polite" aria-atomic="true">
          {filterContext}
        </div>

        {/* Suggest a topic */}
        <p className={styles.suggestLink}>
          Missing something?{' '}
          <Link to="https://github.com/alexarguello/accessibility-hub/issues/new?template=suggest-hot-topic.md">
            Suggest a topic
          </Link>{' '}
          via GitHub Issues.
        </p>

        {/* Topic Cards */}
        <ul
          className={styles.topicsGrid}
          aria-describedby="filter-context"
          role="list"
        >
          {visibleTopics.map((topic, i) => (
            <li key={i} role="listitem">
              <TopicCard topic={topic} />
            </li>
          ))}
        </ul>
      </div>
    </main>
    </Layout>
  );
}