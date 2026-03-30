'use client';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  // Simplified handler for PayFast or manual checkout MVP
  const handleCheckout = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // In a real app we'd POST to /api/orders and integrate PayFast
    // Here we simulate a successful payment flow
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      alert('Order placed successfully! In a real version, this redirects to PayFast gateway.');
      router.push('/');
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h2>Your cart is empty</h2>
        <button onClick={() => router.push('/shop')} className="btn-primary">Go to Shop</button>
      </div>
    );
  }

  return (
    <div className="checkout-page" style={{ maxWidth: '600px', margin: '0 auto', background: 'var(--card-bg)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
      <h1 style={{ marginBottom: '2rem' }}>Checkout & Delivery</h1>
      <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
          <input required type="text" style={{ width: '100%', padding: '0.75rem', background: '#333', border: '1px solid var(--border-color)', color: 'white', borderRadius: '4px' }} placeholder="Oom Schalk" />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Delivery Address</label>
          <input required type="text" style={{ width: '100%', padding: '0.75rem', background: '#333', border: '1px solid var(--border-color)', color: 'white', borderRadius: '4px' }} placeholder="123 Braai Street, Pretoria" />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Phone Number</label>
          <input required type="tel" style={{ width: '100%', padding: '0.75rem', background: '#333', border: '1px solid var(--border-color)', color: 'white', borderRadius: '4px' }} placeholder="082 123 4567" />
        </div>
        
        <div style={{ margin: '1rem 0', padding: '1rem', background: '#222', borderRadius: '4px' }}>
          <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', justifyContent: 'space-between' }}>
            <span>Order Total:</span>
            <span style={{ color: 'var(--primary)' }}>R{total}</span>
          </h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#888' }}>* Secure payment via PayFast</p>
        </div>
        
        <button type="submit" disabled={isProcessing} className="btn-primary" style={{ width: '100%', opacity: isProcessing ? 0.7 : 1 }}>
          {isProcessing ? 'Processing Secure Payment...' : 'Pay with PayFast'}
        </button>
      </form>
    </div>
  );
}
