'use client';
import { useCart } from '@/context/CartContext';

export default function AddToCartButton({ 
  product, 
  className = "btn-primary", 
  style = { marginTop: 'auto' },
  children
}) {
  const { addToCart } = useCart();
  return (
    <button 
      className={className} 
      style={style}
      onClick={() => addToCart(product)}
    >
      {children || "Add to Cart"}
    </button>
  );
}
