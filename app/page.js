import Hero from '../components/Hero';
import Categories from '../components/Categories';
import Products from '../components/Products';
import Bakery from '../components/Bakery';
import About from '../components/About';

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <Products />
      <Bakery />
      <About />
    </main>
  );
}
