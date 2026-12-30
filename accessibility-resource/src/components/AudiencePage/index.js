import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { StatusLink } from '../DocStatus';
import { audiences, getAudience } from '../../data/audiences';
import styles from './styles.module.css';

/** Landing page for one audience: curated links in plain lists, grouped by task. */
export default function AudiencePage({ id }) {
  const audience = getAudience(id);
  const others = audiences.filter((other) => other.id !== id);

  return (
    <Layout title={audience.title} description={audience.intro}>
      <main className={styles.page}>
        <div className={styles.container}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
            <span aria-current="page">{audience.title}</span>
          </nav>

          <h1>{audience.title}</h1>
          <p className={styles.intro}>{audience.intro}</p>
          <p className={styles.note}>
            Pages marked <strong>Draft</strong>, <strong>In progress</strong> or{' '}
            <strong>Planned</strong> are not finished yet.
          </p>

          {audience.groups.map((group, index) => {
            const headingId = `${audience.id}-group-${index}`;
            return (
              <section key={group.title} aria-labelledby={headingId} className={styles.group}>
                <h2 id={headingId}>{group.title}</h2>
                {group.description && <p>{group.description}</p>}
                <ul className={styles.links}>
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <StatusLink to={link.to}>{link.label}</StatusLink>
                      {link.description && (
                        <span className={styles.linkDescription}>{link.description}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          <section aria-labelledby={`${audience.id}-more`} className={styles.more}>
            <h2 id={`${audience.id}-more`}>More ways to explore</h2>
            <ul className={styles.links}>
              <li>
                <Link to={audience.map.to}>{audience.map.label}</Link>
              </li>
              <li>
                <Link to="/search">Search the hub</Link>
              </li>
              {others.map((other) => (
                <li key={other.id}>
                  <Link to={other.to}>For {other.title.toLowerCase()}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </Layout>
  );
}
