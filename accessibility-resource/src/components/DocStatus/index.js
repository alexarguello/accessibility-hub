import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import styles from './styles.module.css';

const UNFINISHED = ['draft', 'wip', 'planned', 'review-needed'];

/** Short label shown next to a link, per frontmatter status. */
const badgeText = {
  draft: 'Draft',
  wip: 'In progress',
  'review-needed': 'Draft',
  planned: 'Planned',
};

export function isUnfinished(status) {
  return UNFINISHED.includes(String(status ?? '').toLowerCase());
}

/** Status of the doc at an internal link such as "/docs/hot-topics/aria-roles". */
export function useDocStatus(to) {
  const data = usePluginData('a11yhub-doc-status');
  if (!to || !to.startsWith('/docs')) return undefined;
  const route = to.split('#')[0].replace(/\/$/, '');
  return data?.docs?.[route]?.status?.toLowerCase();
}

/** The badge's text for a status, or '' for a finished page. */
export function statusLabel(status) {
  return isUnfinished(status) ? badgeText[status] ?? 'Draft' : '';
}

/** Visible text label for an unfinished page. Renders nothing for finished pages. */
export function StatusBadge({ status }) {
  if (!isUnfinished(status)) return null;
  return <span className={styles.badge}>{statusLabel(status)}</span>;
}

/**
 * A link that says so when its target is not finished. The badge sits inside
 * the link, so it is part of the link's name for screen readers too.
 */
export function StatusLink({ to, children, className }) {
  const status = useDocStatus(to);
  return (
    <Link to={to} className={className}>
      {children}
      {isUnfinished(status) && (
        <>
          {' '}
          <StatusBadge status={status} />
        </>
      )}
    </Link>
  );
}
