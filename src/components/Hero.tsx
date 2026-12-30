'use client';

import AssetImage from './AssetImage';
import { copy } from '@/lib/copy';
import styles from './Sections.module.scss';

export default function Hero() {
  function scrollToIntro() {
    document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <header className={styles.hero}>
      <AssetImage src="/assets/headerBg.webp" alt="" className={styles.heroBg} />
      <div className={styles.heroContent}>
        <AssetImage
          src="/assets/stranger-things-tt.webp"
          alt={copy.titleTreatmentAlt}
          className={styles.tt}
          fallback={
            <div className={styles.ttPlaceholder} role="img" aria-label={copy.titleTreatmentAlt}>
              <small>Netflix</small>
              <span>Stranger Things</span>
              <em>Clubhouse</em>
            </div>
          }
        />
      </div>
      <button type="button" className={styles.arrow} onClick={scrollToIntro} aria-label="Scroll down">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 4h2v12.2l4.6-4.6L19 13l-7 7-7-7 1.4-1.4 4.6 4.6z" />
        </svg>
      </button>
    </header>
  );
}
