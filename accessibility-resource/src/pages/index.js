import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { StatusLink } from '../components/DocStatus';
import { audiences, alsoOnTheHub } from '../data/audiences';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout
      title="Accessibility resources and tools"
      description="Accessibility resources and tools for people with disabilities, caregivers, developers, designers and contributors.">
      <main className={styles.home}>
        <div className={styles.container}>
          <header className={styles.hero}>
            <h1 className={styles.title}>A11YHub</h1>
            <p className={styles.subtitle}>
              Accessibility tools, guides and resources, gathered in one place. Choose
              the path that fits you.
            </p>
          </header>

          <section aria-labelledby="audiences-heading">
            <h2 id="audiences-heading" className={styles.sectionHeading}>
              Where would you like to start?
            </h2>
            <ul className={styles.audienceGrid}>
              {audiences.map((audience) => (
                <li key={audience.id} className={styles.audienceCard}>
                  <h3 className={styles.audienceTitle}>
                    <Link to={audience.to}>{audience.title}</Link>
                  </h3>
                  <p className={styles.audienceSummary}>{audience.summary}</p>
                  <p className={styles.listLabel} id={`${audience.id}-popular`}>
                    Good places to begin
                  </p>
                  <ul className={styles.featuredList} aria-labelledby={`${audience.id}-popular`}>
                    {audience.featured.map((item) => (
                      <li key={item.to}>
                        <StatusLink to={item.to}>{item.label}</StatusLink>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={audience.to}
                    className={styles.seeAll}
                    aria-label={`See everything for ${audience.title.toLowerCase()}`}>
                    See everything <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="also-heading" className={styles.also}>
            <h2 id="also-heading" className={styles.sectionHeading}>
              Also on the hub
            </h2>
            <ul className={styles.alsoGrid}>
              {alsoOnTheHub.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={styles.alsoLink}>
                    {item.label}
                  </Link>
                  <span className={styles.alsoDescription}>{item.description}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </Layout>
  );
}
