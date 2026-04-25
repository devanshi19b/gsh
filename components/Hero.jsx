import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent}`}>
        <h1 className={styles.title}>Taste the Divine Tradition</h1>
        <p className={styles.subtitle}>Handcrafted sweets inspired by the heritage of Braj. Made with pure ingredients and timeless love.</p>
        <div className={styles.btnGroup}>
          <Link href="#categories" className="btn btn-primary">Explore Our Sweets</Link>
          <Link href="#footer" className="btn btn-secondary">Visit Our Store</Link>
        </div>
      </div>
    </section>
  );
}
