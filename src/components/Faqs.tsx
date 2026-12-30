'use client';

import { useState } from 'react';
import { faqs } from '@/lib/faqs';
import { copy } from '@/lib/copy';
import styles from './Sections.module.scss';

export default function Faqs() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.faqBox}>
        <h2 id="faq-title" className={styles.faqTitle}>
          {copy.faqTitle}
        </h2>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {faqs.map((faq, i) => {
            const open = active === i;
            return (
              <li key={faq.question} className={`${styles.faqItem} ${open ? styles.open : ''}`}>
                <button
                  type="button"
                  className={styles.faqQuestion}
                  aria-expanded={open}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => setActive(open ? null : i)}
                >
                  <span>{faq.question}</span>
                  <span className={styles.icon} aria-hidden="true" />
                </button>
                <div id={`faq-answer-${i}`} role="region" hidden={!open} className={styles.faqAnswer}>
                  {faq.answer}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
