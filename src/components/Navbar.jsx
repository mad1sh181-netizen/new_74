function Navbar({ count, toggle }) {
  return (
    <div className="navbar-glass">
      <div className="nav-content">
        <div className="logo">🛒 TechShop</div>

        <div className="nav-right">
          <span className="welcome">👋 Xush kelibsiz</span>
          <button className="cart-btn" onClick={toggle}>
            Savat ({count})
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;