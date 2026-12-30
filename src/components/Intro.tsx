import { copy } from '@/lib/copy';
import styles from './Sections.module.scss';

export default function Intro() {
  return (
    <section id="intro" className={styles.intro}>
      <h1>{copy.introTitle}</h1>
      <p>{copy.introDescription}</p>
    </section>
  );
}
