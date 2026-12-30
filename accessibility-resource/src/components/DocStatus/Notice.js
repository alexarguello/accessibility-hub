import React from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import { isUnfinished } from './index';

/**
 * Notice at the top of a doc whose frontmatter status is draft, wip or planned.
 * It goes away when the status changes to published.
 */
export default function DocStatusNotice({ status }) {
  const value = String(status ?? '').toLowerCase();
  if (!isUnfinished(value)) return null;

  return (
    <p className="doc-status-notice" role="note">
      <strong>
        {value === 'planned' ? (
          <Translate id="a11yhub.status.planned.label">Planned page.</Translate>
        ) : value === 'wip' ? (
          <Translate id="a11yhub.status.wip.label">Work in progress.</Translate>
        ) : (
          <Translate id="a11yhub.status.draft.label">Draft.</Translate>
        )}
      </strong>{' '}
      {value === 'planned' ? (
        <Translate id="a11yhub.status.planned.text">
          This page is a placeholder. Its content has not been written yet.
        </Translate>
      ) : (
        <Translate id="a11yhub.status.draft.text">
          This page is not finished. It may be incomplete or change.
        </Translate>
      )}{' '}
      <Link to="/contributors">
        <Translate id="a11yhub.status.help">Help us complete it.</Translate>
      </Link>
    </p>
  );
}
