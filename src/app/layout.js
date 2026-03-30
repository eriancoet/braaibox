import './globals.css';
import Navbar from '@/components/Navbar';
import { CartProvider } from '@/context/CartContext';

export const metadata = {
  title: 'BraaiBox - Premium SA Meats',
  description: 'Your one-stop shop for fresh meat, biltong, and braai packs.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="container main-content">
            {children}
          </main>
          <footer className="footer">
            <p>© {new Date().getFullYear()} BraaiBox. Crafted in South Africa.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
