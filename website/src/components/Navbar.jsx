function Navbar({ cartCount, user, onLogout }) {
return (
<nav className="navbar">
<h2>ShopEase</h2>
<div className="nav-right">
{user && <span>Welcome, {user.username}!</span>}
<div>🛒 {cartCount}</div>
{user && <button onClick={onLogout} className="logout-btn">Logout</button>}
</div>
</nav>
);
}


export default Navbar;