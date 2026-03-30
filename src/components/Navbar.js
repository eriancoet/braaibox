'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();
  
  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href="/" className="logo">
          <span>🔥</span> BraaiBox
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/cart" className="cart-link" style={{ fontWeight: 'bold', color: 'var(--primary)' }}>
            Cart ({itemCount || 0}) 🛒
          </Link>
        </div>
      </div>
    </nav>
  );
}
