import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className={`container ${styles.container}`}>
        <div className={styles.imageColumn}>
          <div className={styles.imageWrapper}>
            <Image 
              src="/inside-image.webp" 
              alt="Gopal Sweets House Store" 
              fill
              style={{ objectFit: 'cover' }}
              className={styles.image}
            />
          </div>
          <div className={styles.decorativeSquare}></div>
        </div>
        
        <div className={styles.contentColumn}>
          <h2 className={styles.title}>Our Heritage</h2>
          <div className={styles.divider}></div>
          <p className={styles.text}>
            Welcome to Gopal Sweets House, where tradition meets taste. For decades, we have been serving the finest North Indian sweets, crafted with authentic recipes passed down through generations.
          </p>
          <p className={styles.text}>
            Our commitment to quality means we use only the purest ingredients—rich desi ghee, premium dry fruits, and the freshest milk. Every sweet in our shop tells a story of festivity, love, and cultural heritage.
          </p>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Pure Veg</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>30+</span>
              <span className={styles.statLabel}>Years of Trust</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
