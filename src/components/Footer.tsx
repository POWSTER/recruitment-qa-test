import Link from 'next/link';
import AssetImage from './AssetImage';
import { copy } from '@/lib/copy';
import styles from './Sections.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Link href="/" aria-label={copy.titleTreatmentAlt}>
        <AssetImage
          src="/assets/stranger-things-tt.webp"
          alt={copy.titleTreatmentAlt}
          className={styles.footerLogoImg}
          fallback={
            <div className={styles.footerLogo}>
              <small>Netflix</small>
              Stranger Things
              <em>Clubhouse</em>
            </div>
          }
        />
      </Link>
      <div className={styles.footerLinks}>
        <Link href="/terms">{copy.footerPrivacy}</Link>
      </div>
      <p className={styles.qaNote}>{copy.qaBanner}</p>
    </footer>
  );
}
