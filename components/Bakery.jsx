import Image from 'next/image';
import styles from './Bakery.module.css';

const bakeryItems = [
  { id: 1, name: 'Black Forest Cake', type: 'Cakes', image: '/main-image.webp' },
  { id: 2, name: 'Pineapple Pastry', type: 'Pastries', image: '/main-image.webp' },
  { id: 3, name: 'Aloo Patties', type: 'Patties', image: '/main-image.webp' },
];

export default function Bakery() {
  return (
    <section id="bakery" className={`section ${styles.bakerySection}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className="section-title">Fresh from the Oven</h2>
          <p className={styles.subtitle}>Our bakery brings you the perfect blend of modern taste and traditional quality.</p>
        </div>
        
        <div className={styles.grid}>
          {bakeryItems.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className={styles.content}>
                <span className={styles.type}>{item.type}</span>
                <h3 className={styles.name}>{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
