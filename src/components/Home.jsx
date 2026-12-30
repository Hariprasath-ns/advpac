function Home({ onShopNow }) {
  return (
    <section className="home-hero" id="home">
      <div className="hero-content">
        <p className="hero-kicker"><span className="hero-dot" /> FRESH FROM LOCAL FARMS</p>
        <h1>Fresh Groceries,<br />Everyday Essentials</h1>
        <p className="hero-copy">
          Good things grow close to home. Find your daily favourites,
          picked fresh and delivered with care.
        </p>
        <button className="hero-button" type="button" onClick={onShopNow}>
          Shop Now <span aria-hidden="true">→</span>
        </button>
        <div className="hero-note">
          <span aria-hidden="true">✦</span> A little fresher, a lot closer
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-sun" />
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
          alt=""
        />
        <div className="hero-image-label">
          <span className="label-icon">✿</span>
          <span><strong>Picked fresh</strong><small>just for you</small></span>
        </div>
      </div>
      <div className="hero-bottom-note">
        <span>01 — GOOD FOOD</span><span>02 — EVERY DAY</span>
      </div>
    </section>
  )
}

export default Home
