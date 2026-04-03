import styles from './Hero.module.css';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.heading}>Welcome to Our Site</h1>
      <p className={styles.paragraph}>
        Discover amazing features and join our community today.
      </p>
      <Link href="/play">
        <button className={styles.button}>Get Started</button>
      </Link>
    </section>
  );
}