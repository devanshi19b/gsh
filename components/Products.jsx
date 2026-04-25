import styles from './Products.module.css';

const productList = [
  { id: 1, name: 'Premium Kaju Katli', price: '₹600/kg', image: 'https://images.unsplash.com/photo-1626132646529-500337552948?q=80&w=600&auto=format&fit=crop', badge: 'Divine' },
  { id: 2, name: 'Special Motichoor Laddu', price: '₹400/kg', image: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?q=80&w=600&auto=format&fit=crop', badge: 'Bestseller' },
  { id: 3, name: 'Gopal special Peda', price: '₹550/kg', image: 'https://images.unsplash.com/photo-1596797038530-2c39fa80b6c9?q=80&w=600&auto=format&fit=crop', badge: 'Signature' },
  { id: 4, name: 'Dry Fruit Platter', price: '₹1200/kg', image: 'https://images.unsplash.com/photo-1621263764251-419141973b75?q=80&w=600&auto=format&fit=crop', badge: 'Premium' },
];

export default function Products() {
  return (
    <section className="section" id="products">
      <div className="container">
        <h2 className="section-title">Divine Selections</h2>
        <div className={styles.grid}>
          {productList.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.name} className={styles.image} />
                <span className={styles.badge}>{product.badge}</span>
              </div>
              <div className={styles.content}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.price}>{product.price}</p>
                <button className={styles.addToCart}>View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
