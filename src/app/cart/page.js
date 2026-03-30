'use client';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const router = useRouter();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h2>Your cart is empty</h2>
        <p style={{ color: '#ccc', marginBottom: '2rem' }}>Looks like you haven't added any braai meat yet.</p>
        <Link href="/shop" className="btn-primary">Browse Shop</Link>
      </div>
    );
  }

  return (
    <div className="cart-page" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>Your Cart</h1>
      <div className="cart-items" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        {cart.map(item => (
          <div key={item._id} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            background: 'var(--card-bg)', padding: '1rem', borderRadius: '8px',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ position: 'relative', width: '60px', height: '60px', borderRadius: '4px', overflow: 'hidden', flexShrink: 0 }}>
                <Image src="/steak.jpeg" alt={item.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h3>
                <p style={{ margin: 0, color: 'var(--primary)' }}>R{item.price}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                onClick={() => updateQuantity(item._id, -1)}
                style={{ background: '#333', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}
              >-</button>
              <span>{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item._id, 1)}
                style={{ background: '#333', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}
              >+</button>
              <button 
                onClick={() => removeFromCart(item._id)}
                style={{ background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer', marginLeft: '1rem' }}
              >Remove</button>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <h2 style={{ display: 'flex', justifyContent: 'space-between', margin: '0 0 1.5rem 0' }}>
          <span>Total:</span>
          <span style={{ color: 'var(--primary)' }}>R{total}</span>
        </h2>
        <button onClick={() => router.push('/checkout')} className="btn-primary" style={{ display: 'block', width: '100%', textAlign: 'center' }}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
