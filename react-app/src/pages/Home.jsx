import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>Indian homemade food<br /><span className="gradient-text">delivered fast</span></h1>
            <p>Student-friendly pricing, homecooked taste. Browse today's specials and order in minutes.</p>
            <Link to="/menu" className="btn btn-primary">🍽️ Start Ordering</Link>
            <div className="hero-badges">
              <span className="hero-badge">🔥 Fresh Daily</span>
              <span className="hero-badge">⚡ 30-min Delivery</span>
              <span className="hero-badge">💰 Budget Friendly</span>
            </div>
          </div>
          <div className="hero-image">
            <img src="/images/hero-food.png" alt="Delicious Indian food spread" />
            <div className="hero-glow" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar reveal">
        <div className="container stats-inner">
          {[
            { icon: '🧑‍🎓', value: '500+', label: 'Happy Students' },
            { icon: '🍲', value: '50+', label: 'Dishes Available' },
            { icon: '🕐', value: '30 min', label: 'Avg. Delivery' },
            { icon: '⭐', value: '4.8', label: 'Avg. Rating' },
          ].map((s, i) => (
            <div className="stat-card" key={i}>
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Search */}
      <section className="search-section reveal">
        <div className="container">
          <h2 className="section-title">Find your meal</h2>
          <div className="search-bar">
            <input type="text" placeholder="Search for Biryani, Curry, Snacks..." id="home-search" />
            <Link to="/menu" className="btn btn-primary" id="home-search-btn">Search</Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works reveal">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Ordering your favourite meal is just 3 simple steps away.</p>
          <div className="steps-grid">
            {[
              { num: 1, title: 'Browse the Menu', desc: 'Explore our wide range of home-cooked Indian dishes, from biryanis to snacks.' },
              { num: 2, title: 'Place Your Order', desc: 'Add your favourites to cart, pick your payment method, and confirm your order.' },
              { num: 3, title: 'Enjoy Your Meal', desc: 'We deliver hot, fresh food right to your doorstep in under 30 minutes.' },
            ].map(step => (
              <div className="step-card" key={step.num}>
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
