import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  function linkClass({ isActive }) {
    return isActive ? 'nav-link active' : 'nav-link';
  }

  const onAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <header className="topbar">
      <div className="topbar-inner container">
        <button className="brand" onClick={() => navigate('/')}>
          <span className="brand-mark">🎓</span>
          <span>LearnVerse</span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" className={linkClass} end>
            Explore
          </NavLink>
          <NavLink to="/my-learning" className={linkClass}>
            My Learning
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart {cartCount > 0 ? <span className="chip">{cartCount}</span> : null}
          </NavLink>
        </nav>

        <div className="topbar-actions">
          {isAuthenticated ? (
            <>
              <span className="welcome">Hi, {user.name.split(' ')[0]}</span>
              <button className="btn btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            !onAuthPage && (
              <>
                <button className="btn btn-ghost" onClick={() => navigate('/login')}>
                  Login
                </button>
                <button className="btn btn-primary" onClick={() => navigate('/register')}>
                  Register
                </button>
              </>
            )
          )}
        </div>
      </div>
    </header>
  );
}
