import React, { useRef, useState } from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import styles from './GuideMe.module.css';
import config from './guide-me.config.json';

const MAX_CHARS = 1000;
const TIMEOUT_MS = 110000;

// Turns the model's short markdown (paragraphs, lists, links, bold, inline code) into React elements.
// It never inserts HTML, and it only makes links from http and https addresses.
function renderInline(text, keyPrefix) {
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|(https?:\/\/[^\s)<]+[^\s).,;:!?<])/g;
  const parts = [];
  let last = 0;
  let match;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[1]) parts.push(<a key={key} href={match[2]}>{match[1]}</a>);
    else if (match[3]) parts.push(<strong key={key}>{match[3]}</strong>);
    else if (match[4]) parts.push(<code key={key}>{match[4]}</code>);
    else parts.push(<a key={key} href={match[5]}>{match[5]}</a>);
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function renderAnswer(text) {
  const blocks = [];
  let list = null;
  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? 'ol' : 'ul';
    const id = blocks.length;
    blocks.push(
      <Tag key={`l${id}`}>
        {list.items.map((item, n) => <li key={n}>{renderInline(item, `l${id}-${n}`)}</li>)}
      </Tag>
    );
    list = null;
  };
  text.split('\n').forEach((line) => {
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    const number = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (bullet || number) {
      const ordered = Boolean(number);
      if (!list || list.ordered !== ordered) { flush(); list = { ordered, items: [] }; }
      list.items.push((bullet || number)[1]);
    } else if (line.trim() === '') {
      flush();
    } else {
      flush();
      const id = blocks.length;
      blocks.push(<p key={`p${id}`}>{renderInline(line.trim(), `p${id}`)}</p>);
    }
  });
  flush();
  return blocks;
}

export default function GuideMePage() {
  const [turns, setTurns] = useState([]);     // {role: 'you' | 'guide', text}
  const [history, setHistory] = useState([]); // sent back to the service with each question
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const field = useRef(null);
  const connected = Boolean(config.endpoint);

  async function send(event) {
    event.preventDefault();
    const question = message.trim();
    if (!question || busy || !connected) return;
    setBusy(true);
    setError('');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(config.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, history }),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'The guide could not answer. Please try again.');
      setTurns((t) => [...t, { role: 'you', text: question }, { role: 'guide', text: data.answer }]);
      setHistory(data.history || []);
      setMessage('');
    } catch (problem) {
      if (problem.name === 'AbortError') setError('The guide took too long to answer. Please try again.');
      else if (problem instanceof TypeError) setError('Could not reach the guide. Check your connection and try again.');
      else setError(problem.message);
    } finally {
      clearTimeout(timer);
      setBusy(false);
      if (field.current) field.current.focus();
    }
  }

  function startOver() {
    setTurns([]);
    setHistory([]);
    setError('');
    setMessage('');
    if (field.current) field.current.focus();
  }

  return (
    <Layout
      title="Guide Me (preview)"
      description="An experimental assistant that answers questions from the pages of this site."
    >
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.wrapper}>
        <h1>Guide Me (preview)</h1>
        <div className={styles.notice}>
          <p><strong>This is an early test.</strong> Ask a question about accessibility and the guide answers from the pages of this site, with links to them.</p>
          <p>Answers can be wrong. Check the linked page. The guide does not give medical, legal or financial advice. Do not type personal information: your question is sent to an online AI service.</p>
        </div>

        {!connected && (
          <p role="alert" className={styles.error}>The guide is not connected yet.</p>
        )}

        {turns.length > 0 && (
          <ol className={styles.conversation} aria-label="Conversation" aria-live="polite">
            {turns.map((turn, n) => (
              <li key={n} className={`${styles.turn} ${turn.role === 'you' ? styles.you : ''}`}>
                <span className={styles.who}>{turn.role === 'you' ? 'You asked' : 'Guide answered'}</span>
                {turn.role === 'you' ? <p>{turn.text}</p> : renderAnswer(turn.text)}
              </li>
            ))}
          </ol>
        )}

        <p role="status" className={styles.status}>
          {busy ? 'Looking through the site. This can take up to a minute.' : ''}
        </p>
        {error && <p role="alert" className={styles.error}>{error}</p>}

        <form onSubmit={send}>
          <label htmlFor="guide-question" className={styles.field}>Your question</label>
          <span id="guide-hint" className={styles.hint}>
            English or Spanish. For example: How do I start with a screen reader on my phone? Up to {MAX_CHARS} characters.
          </span>
          <textarea
            id="guide-question"
            ref={field}
            className={styles.textarea}
            value={message}
            maxLength={MAX_CHARS}
            onChange={(e) => setMessage(e.target.value)}
            aria-describedby="guide-hint"
            disabled={!connected}
          />
          <div className={styles.actions}>
            <button type="submit" className="button button--primary" disabled={busy || !connected || !message.trim()}>
              {busy ? 'Asking...' : 'Ask the guide'}
            </button>
            {turns.length > 0 && (
              <button type="button" className="button button--secondary" onClick={startOver} disabled={busy}>
                Start a new conversation
              </button>
            )}
          </div>
        </form>
      </main>
    </Layout>
  );
}
