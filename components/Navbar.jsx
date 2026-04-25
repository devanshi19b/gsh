import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <Link href="/">
            <div className={styles.logoWrapper}>
              <span className={styles.logoText}>Gopal</span>
              <span className={styles.logoSubText}>Sweets House</span>
              <span className={styles.morPankh}>🪶</span>
            </div>
          </Link>
        </div>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li className={styles.dropdown}>
              <Link href="/sweets" className={styles.dropbtn}>Products ▾</Link>
              <div className={styles.dropdownContent}>
                <Link href="/sweets#bengali">Bengali Sweets</Link>
                <Link href="/sweets#gujarati">Gujarati Sweets</Link>
                <Link href="/sweets#milk">Made with Milk</Link>
                <Link href="/sweets#fruits-nuts">Fruits & Nuts</Link>
              </div>
            </li>
            <li><Link href="/bakery">Bakery</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <button className={styles.mobileMenuBtn}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
