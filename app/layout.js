import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Gopal Sweets House | Authentic North Indian Sweets',
  description: 'Gopal Sweets House - Authentic North Indian Sweets with a Modern Touch. Enjoy our delicious laddus, barfis, cakes, and pastries.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
