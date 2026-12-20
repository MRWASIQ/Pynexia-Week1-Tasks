import { useMemo, useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Red Rose Bouquet', category: 'Roses', price: 2500, rating: 4.8, reviews: 120, emoji: '🌹' },
  { id: 2, name: 'Pastel Tulip Box', category: 'Tulips', price: 3200, rating: 4.6, reviews: 84, emoji: '🌷' },
  { id: 3, name: 'Sunflower Joy', category: 'Seasonal', price: 1800, rating: 4.5, reviews: 57, emoji: '🌻' },
  { id: 4, name: 'White Lily Arrangement', category: 'Lilies', price: 3500, rating: 4.9, reviews: 143, emoji: '💐' },
  { id: 5, name: 'Orchid Elegance', category: 'Orchids', price: 4200, rating: 4.7, reviews: 66, emoji: '🪷' },
  { id: 6, name: 'Mixed Garden Basket', category: 'Seasonal', price: 2900, rating: 4.4, reviews: 39, emoji: '🌼' },
];

const CATEGORIES = ['All', ...new Set(PRODUCTS.map((p) => p.category))];

function Stars({ value }) {
  const full = Math.round(value);
  return (
    <span className="stars" aria-label={`Rated ${value} out of 5`}>
      {'★'.repeat(full)}
      {'☆'.repeat(5 - full)}
    </span>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);

  const visible = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        p.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, category]);

  return (
    <div className="shop">
      <header className="topbar">
        <div className="brand">BloomCart</div>
        <input
          className="search"
          type="search"
          placeholder="Search flowers..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
        />
        <button className="cart" aria-label={`Cart, ${cartCount} items`}>
          🛒
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </header>

      <main>
        <section className="intro">
          <h1>Fresh blooms, delivered with care</h1>
          <p>Hand-picked flowers and gifts for every occasion.</p>
        </section>

        <div className="chips" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`chip ${category === c ? 'active' : ''}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid">
          {visible.map((p) => (
            <article className="card" key={p.id}>
              <div className="art" aria-hidden="true">{p.emoji}</div>
              <div className="info">
                <span className="cat">{p.category}</span>
                <h2>{p.name}</h2>
                <div className="meta">
                  <Stars value={p.rating} />
                  <span className="count">({p.reviews})</span>
                </div>
                <div className="row">
                  <strong className="price">PKR {p.price.toLocaleString()}</strong>
                  <button className="add" onClick={() => setCartCount((n) => n + 1)}>
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
          {visible.length === 0 && <p className="empty">No flowers match your search.</p>}
        </div>
      </main>
    </div>
  );
}
