import Link from 'next/link';
import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';

const featuredSmall = [
  { _id: 'fs1', name: 'Karoo Lamb Chops', price: 280, desc: 'Premium cut, perfect for the braai.', image: '/lambchops.jpeg' },
  { _id: 'fs2', name: 'Boerewors 1kg', price: 120, desc: 'Traditional South African sausage.', image: '/boerewors.jpeg' },
  { _id: 'fs3', name: 'Wagyu Burger Patties', price: 150, desc: 'Juicy 100% Wagyu beef.', image: '/burger.jpeg' },
  { _id: 'fs4', name: 'Pork Belly Spareribs', price: 210, desc: 'Slow-smoked and marinated.', image: '/ribs.jpeg' }
];

const featuredLarge = {
  _id: 'fl1',
  name: 'Weekend Wagyu Sale (M)',
  price: 199,
  oldPrice: 299,
  desc: 'Get everything you need for the perfect weekend braai. Includes our famous Wagyu collection.',
  image: '/Weekend-Wagyu-Sale.jpeg'
};

export default function Home() {
  return (
    <div className="home-container" style={{ textAlign: "center", paddingBottom: "4rem", marginTop: "-2rem" }}>
      <section className="hero">
        <Image
          src="/hero.jpeg"
          alt="Premium Quality Meat & Biltong"
          fill
          priority
          style={{ objectFit: "cover", zIndex: 0 }}
        />
        <div className="hero-overlay"></div>
        <div className="hero-content glass-panel">
          <h1 style={{ fontSize: "3.5rem", marginBottom: "1rem", textShadow: "0 2px 10px rgba(0,0,0,0.5)", lineHeight: "1.1" }}>
            Premium Quality<br />Meat & Biltong
          </h1>
          <p style={{ fontSize: "1.25rem", color: "#eaeaea", marginBottom: "2.5rem", textShadow: "0 1px 5px rgba(0,0,0,0.5)", maxWidth: "500px" }}>
            Delivered fresh to your door. Perfect for your weekend braai.
          </p>
          <Link href="/shop" className="btn-primary" style={{ boxShadow: "0 4px 15px rgba(215, 38, 56, 0.4)", padding: "1rem 2rem", fontSize: "1.1rem" }}>
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Design Section */}
      <section className="fd-section">
        <div className="fd-grid">
          
          {/* Left Sidebar */}
          <aside className="fd-sidebar">
            <h2>The<br/>South African<br/>Way<br/><span className="fd-accent">Braai meat shop</span></h2>
            <div className="fd-filters-header">
              Filters
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </div>
            
            <span className="fd-shop-by">Shop By</span>
            
            <ul className="fd-filter-list">
              <li><div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><span className="fd-dot"></span> Meat</div> <span style={{fontSize: '0.8rem', border: '1px solid #0b2e21', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>⌄</span></li>
              <li><div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><span className="fd-dot"></span> Biltong</div> <span style={{fontSize: '0.8rem', border: '1px solid #0b2e21', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>⌄</span></li>
              <li><div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><span className="fd-dot"></span> Braais</div>  <span style={{fontSize: '0.8rem', border: '1px solid #0b2e21', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>⌄</span></li>
              <li><div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><span className="fd-dot"></span> Wood</div>  <span style={{fontSize: '0.8rem', border: '1px solid #0b2e21', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>⌄</span></li>
              <li><div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><span className="fd-dot"></span> Charcoal</div> <span style={{fontSize: '0.8rem', border: '1px solid #0b2e21', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>⌄</span></li>
              <li><div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}><span className="fd-dot"></span> Wine</div>  <span style={{fontSize: '0.8rem', border: '1px solid #0b2e21', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>⌄</span></li>
            </ul>
          </aside>

          {/* Center 2x2 Grid */}
          <div className="fd-center-grid">
            {featuredSmall.map((item, i) => (
              <div key={item._id} className="fd-card">
                {(i === 0 || i === 3) && <div className="fd-badge" style={{ bottom: i === 3 ? '1rem' : 'auto', top: i === 0 ? '1rem' : 'auto' }}>Newest</div>}
                <div className="fd-card-image">
                  <Image src={item.image ?? '/steak.jpeg'} fill style={{ objectFit: 'cover' }} alt={item.name} />
                </div>
                <h4 className="fd-card-title">{item.name}</h4>
                <p className="fd-card-desc">{item.desc}</p>
                <AddToCartButton product={item} className="fd-arrow" style={{}}>
                  {`>`}
                </AddToCartButton>
              </div>
            ))}
          </div>

          {/* Right Large Card */}
          <div className="fd-large-card-wrapper">
            <div className="fd-large-card">
              <div className="fd-large-img">
                <Image src={featuredLarge.image ?? '/steak.jpeg'} fill style={{ objectFit: 'cover' }} alt="Featured" />
                <div className="fd-sale-circle">Sale</div>
              </div>
              <div className="fd-large-content">
                <h3 className="fd-large-title">{featuredLarge.name}</h3>
                <p className="fd-large-desc">{featuredLarge.desc}</p>
                
                <div className="fd-price-row">
                  <div>
                    <span className="fd-price-old">R{featuredLarge.oldPrice}</span>
                    <span className="fd-price-new">R{featuredLarge.price}</span>
                  </div>
                  <div>
                    <span className="fd-size-title">Packet size</span>
                    <div className="fd-sizes">
                      <span className="fd-size-btn">S</span>
                      <span className="fd-size-btn active">M</span>
                      <span className="fd-size-btn">L</span>
                      <span className="fd-size-btn">XL</span>
                    </div>
                  </div>
                </div>
                
                <AddToCartButton product={featuredLarge} className="fd-shop-btn" style={{}}>
                  Buy Now
                </AddToCartButton>
              </div>
            </div>
          </div>
          
        </div>
      </section>
      <section className="featured-categories">
        <h2 style={{ marginBottom: "2rem" }}>Shop by Category</h2>
        <div
          className="categories-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem"
          }}
        >
          <Link href="/shop?category=meat" style={{
            background: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            border: "1px solid var(--border-color)",
            transition: "transform 0.2s",
            display: "flex",
            flexDirection: "column",
            textDecoration: "none"
          }} className="category-card">
            <div style={{ position: "relative", width: "100%", height: "200px", marginBottom: "1.5rem", borderRadius: "6px", overflow: "hidden" }}>
              <Image src="/steak.jpeg" alt="Meat & Steak" fill style={{ objectFit: "cover" }} />
            </div>
            <h3 style={{ margin: 0, color: "var(--primary)", textAlign: "center" }}>🥩 Meat & Steak</h3>
          </Link>
          <Link href="/shop?category=biltong" style={{
            background: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            border: "1px solid var(--border-color)",
            transition: "transform 0.2s",
            display: "flex",
            flexDirection: "column",
            textDecoration: "none"
          }} className="category-card">
            <div style={{ position: "relative", width: "100%", height: "200px", marginBottom: "1.5rem", borderRadius: "6px", overflow: "hidden" }}>
              <Image src="/steak.jpeg" alt="Biltong" fill style={{ objectFit: "cover" }} />
            </div>
            <h3 style={{ margin: 0, color: "var(--primary)", textAlign: "center" }}>🥓 Biltong & Droëwors</h3>
          </Link>
          <Link href="/shop?category=packs" style={{
            background: "var(--card-bg)",
            padding: "1.5rem",
            borderRadius: "8px",
            border: "1px solid var(--border-color)",
            transition: "transform 0.2s",
            display: "flex",
            flexDirection: "column",
            textDecoration: "none"
          }} className="category-card">
            <div style={{ position: "relative", width: "100%", height: "200px", marginBottom: "1.5rem", borderRadius: "6px", overflow: "hidden" }}>
              <Image src="/steak.jpeg" alt="Braai Packs" fill style={{ objectFit: "cover" }} />
            </div>
            <h3 style={{ margin: 0, color: "var(--primary)", textAlign: "center" }}>🔥 Braai Packs</h3>
          </Link>
        </div>
      </section>
    </div>
  )
}
