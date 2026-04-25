import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <h3 className={styles.brandTitle}>Gopal Sweets House</h3>
          <p className={styles.description}>
            Spreading sweetness and tradition through divine flavors since 1990. Handcrafted with love in the heart of Braj.
          </p>
          <div className={styles.morPankhFooter}>🪶</div>
        </div>
        
        <div className={styles.links}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">Our Story</Link></li>
            <li><Link href="/sweets">Sweets Menu</Link></li>
            <li><Link href="/bakery">Bakery</Link></li>
            <li><Link href="/contact">Visit Us</Link></li>
          </ul>
        </div>
        
        <div className={styles.contact}>
          <h4>Contact Us</h4>
          <p>Main Market Road, Mathura</p>
          <p>Email: info@gopalsweets.in</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} Gopal Sweets House. Crafted with Divine Love.</p>
      </div>
    </footer>
  );
}
