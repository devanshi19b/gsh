import Image from 'next/image';
import styles from './Categories.module.css';

const categoriesData = [
  { id: 1, name: 'Laddu', image: '/inside-image.webp', link: '#laddu' },
  { id: 2, name: 'Barfi', image: '/inside-image.webp', link: '#barfi' },
  { id: 3, name: 'Bengali Sweets', image: '/inside-image.webp', link: '#bengali' },
  { id: 4, name: 'Dry Fruits', image: '/inside-image.webp', link: '#dryfruits' },
];

export default function Categories() {
  return (
    <section id="categories" className="section">
      <div className="container">
        <h2 className="section-title">Our Specialities</h2>
        <div className={styles.grid}>
          {categoriesData.map((category) => (
            <div key={category.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={category.image} 
                  alt={category.name} 
                  fill
                  style={{ objectFit: 'cover' }}
                />
                <div className={styles.overlay}>
                  <h3 className={styles.categoryName}>{category.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
