import Link from 'next/link';
import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';

// Mock data until DB is populated
const dummyProducts = [
  { _id: '1', name: 'Weekend Braai Pack (4 people)', price: 450, category: 'packs', image: '/braaipack.jpeg' },
  { _id: '2', name: 'Premium Biltong 500g', price: 180, category: 'biltong', image: '/biltong.jpeg' },
  { _id: '3', name: 'Chilli Droëwors 250g', price: 95, category: 'biltong', image: '/chillidrywors.jpeg' },
  { _id: '4', name: 'Karoo Lamb Chops 1kg', price: 280, category: 'meat', image: '/lambchops.jpeg' },
  { _id: '5', name: 'Boerewors 1kg', price: 120, category: 'meat', image: '/boerewors.jpeg' }
];

export default async function Shop(props) {
  // Await searchParams as required in Next 15
  const searchParams = await props.searchParams;
  const category = searchParams?.category;
  
  // Later we will fetch from API
  // const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/products`);
  // const products = await res.json();
  
  const products = dummyProducts.filter(p => category ? p.category === category : true);

  return (
    <div className="shop-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Shop {category ? `- ${category}` : ''}</h1>
        {category && (
          <Link href="/shop" style={{ color: 'var(--primary)' }}>Clear Filter</Link>
        )}
      </div>
      
      <div className="product-grid" style={{
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
        gap: "2rem" 
      }}>
        {products.length === 0 ? (
          <p>No products found in this category.</p>
        ) : (
          products.map(product => (
            <div key={product._id} className="product-card" style={{
              background: 'var(--card-bg)',
              borderRadius: '8px',
              padding: '1.5rem',
              border: '1px solid var(--border-color)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              {/* Product Image Placeholder */}
              <div style={{
                position: 'relative',
                width: '100%',
                height: '200px',
                backgroundColor: '#2a2a2a',
                borderRadius: '4px',
                marginBottom: '1rem',
                overflow: 'hidden'
              }}>
                <Image src={product.image ?? '/steak.jpeg'} alt={product.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>{product.name}</h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)', margin: '0 0 1.5rem 0' }}>
                R{product.price}
              </p>
              <AddToCartButton product={product} />
            </div>
          ))
        )}
      </div>
    </div>
  )
}
