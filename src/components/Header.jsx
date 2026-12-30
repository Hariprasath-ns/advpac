function Header({ cartCount, userName, activePage, onNavigate, onLogout }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand brand-button" type="button" onClick={() => onNavigate('home')} aria-label="Grozo home">
          <span className="brand-mark" aria-hidden="true">g</span>
          grozo<span className="brand-period">.</span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={activePage === 'home' ? 'active' : ''} type="button" onClick={() => onNavigate('home')}>Home</button>
          <button className={activePage === 'products' ? 'active' : ''} type="button" onClick={() => onNavigate('products')}>Products</button>
          <button className={activePage === 'orders' ? 'active' : ''} type="button" onClick={() => onNavigate('orders')}>Orders</button>
          <button className={activePage === 'profile' ? 'active' : ''} type="button" onClick={() => onNavigate('profile')}>Profile</button>
          <button className="cart-link" type="button" onClick={() => onNavigate('products')}>
            Cart <span className="header-cart-count">{cartCount}</span>
          </button>
        </nav>
        <div className="header-user">
          <span>Hello, {userName.split(' ')[0]}</span>
          <button className="logout-button" type="button" onClick={onLogout}>Log out</button>
        </div>
      </div>
    </header>
  )
}

export default Header
