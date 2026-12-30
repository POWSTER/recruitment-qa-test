import AssetImage from './AssetImage';
import styles from './Sections.module.scss';

const tiles = [
  { src: '/assets/polaroids/04.webp', alt: 'Stranger Things Season 5 on a vintage television in a living room' },
  { src: '/assets/polaroids/02.webp', alt: 'Polaroid 2' },
  { src: '/assets/polaroids/03.webp', alt: 'Polaroid 3' },
  { src: '/assets/polaroids/01.webp', alt: 'Steve and Robin at Scoops Ahoy' },
];

export default function Polaroids() {
  return (
    <section className={styles.polaroids} aria-label="Polaroids">
      <div className={styles.tiles}>
        {tiles.map((tile) => (
          <div className={styles.tile} key={tile.src}>
            <div className={styles.polaroid}>
              <div className={styles.polaroidFrame}>
                <span aria-hidden="true">{tile.alt}</span>
                <AssetImage src={tile.src} alt={tile.alt} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
