import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Sparkles } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useCartStore from '../store/cartStore';

export default function Navbar() {
  const cart = useCartStore((state) => state.cart || []);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const links = [
    { to: '/store', label: 'الرئيسية' },
    { to: '/shop', label: 'المتجر' },
  ];

  return (
    <>
      <style>{`
        .aura-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; transition: all 0.4s ease; font-family: 'Tajawal', sans-serif; direction: rtl; }
        .aura-nav.scrolled { background: rgba(10, 10, 18, 0.92) !important; backdrop-filter: blur(20px) !important; border-bottom: 1px solid rgba(255,255,255,0.08) !important; box-shadow: 0 4px 30px rgba(0,0,0,0.3); }
        .nav-inner { max-width: 1180px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; height: 76px; }
        .nav-logo { font-size: 1.5rem; font-weight: 900; text-decoration: none; background: linear-gradient(90deg, #fff 30%, #9da0a5 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing: -0.04em; transition: opacity 0.2s; }
        .nav-logo:hover { opacity: 0.8; }
        .nav-links-desktop { display: flex; gap: 4px; }
        .nav-link-item { padding: 9px 18px; border-radius: 50px; font-size: 0.92rem; font-weight: 600; text-decoration: none; color: #6b7280; transition: all 0.25s; }
        .nav-link-item:hover { color: white; background: rgba(255,255,255,0.07); }
        .nav-link-item.active { color: white; background: rgba(255,255,255,0.1); }
        .nav-actions { display: flex; gap: 10px; align-items: center; }
        .nav-icon-btn { width: 42px; height: 42px; border-radius: 50%; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content:: center; cursor: pointer; color: #9da0a5; transition: all 0.25s; }
        .nav-icon-btn:hover { background: rgba(255,255,255,0.12); color: white; border-color: rgba(255,255,255,0.2); }
        .nav-cart { position: relative; display: flex; align-items: center; justify-content: center; }
        .cart-badge { position: absolute; top: -6px; right: -6px; background: linear-gradient(135deg, #4a6fe3, #a855f7); color: white; font-size: 0.68rem; font-weight: 800; min-width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid #0a0a12; }
        .saas-chip { display: inline-flex; align-items: center; gap: 6px; background: linear-gradient(135deg, rgba(108,99,255,0.2), rgba(168,85,247,0.15)); border: 1px solid rgba(108,99,255,0.4); color: #a78bfa; padding: 7px 16px; border-radius: 50px; font-size: 0.82rem; font-weight: 700; text-decoration: none; transition: all 0.25s; }
        .saas-chip:hover { background: linear-gradient(135deg, rgba(108,99,255,0.35), rgba(168,85,247,0.25)); box-shadow: 0 0 20px rgba(108,99,255,0.3); }
        .mobile-drawer { position: fixed; inset: 0; z-index: 999; display: flex; flex-direction: column; background: rgba(4,6,13,0.98); backdrop-filter: blur(20px); padding: 24px; transform: translateX(-100%); transition: transform 0.35s ease; }
        .mobile-drawer.open { transform: translateX(0); }
        @media (max-width: 768px) { .nav-links-desktop, .saas-chip { display: none !important; } }
      `}</style>

      <nav className={`aura-nav ${scrolled ? 'scrolled' : ''}`} style={{ background: scrolled ? undefined : 'transparent' }}>
        <div className="nav-inner">
          <Link to="/store" className="nav-logo">AURA.</Link>

          <div className="nav-links-desktop">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={`nav-link-item ${isActive(l.to) ? 'active' : ''}`}>{l.label}</Link>
            ))}
          </div>

          <div className="nav-actions">
            <Link to="/" className="saas-chip">
              <Sparkles size={13} />
              ClawCommerce AI
            </Link>
            <button onClick={() => navigate('/shop')} className="nav-icon-btn" title="البحث" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Search size={18} />
            </button>
            <Link to="/cart" className="nav-icon-btn nav-cart" style={{ textDecoration: 'none' }}>
              <ShoppingBag size={18} color={totalItems > 0 ? '#4a6fe3' : undefined} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>
            <button className="nav-icon-btn" onClick={() => setMobileOpen(true)} style={{ display: 'none', alignItems: 'center', justifyContent: 'center' }} id="mobile-menu-btn">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 40 }}>
          <span style={{ fontSize: '1.4rem', fontWeight: 900, color: 'white' }}>AURA.</span>
          <button onClick={() => setMobileOpen(false)} style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>
        {links.map(l => (
          <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)}
            style={{ display: 'block', padding: '16px 0', color: 'white', textDecoration: 'none', fontSize: '1.3rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            {l.label}
          </Link>
        ))}
        <Link to="/cart" onClick={() => setMobileOpen(false)}
          style={{ display: 'block', padding: '16px 0', color: '#4a6fe3', textDecoration: 'none', fontSize: '1.3rem', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          السلة {totalItems > 0 && `(${totalItems})`}
        </Link>
        <Link to="/" onClick={() => setMobileOpen(false)} style={{ display: 'block', marginTop: 32, textAlign: 'center', padding: '15px', background: 'linear-gradient(135deg, #6c63ff, #a855f7)', color: 'white', textDecoration: 'none', borderRadius: 14, fontWeight: 700 }}>
          🤖 ClawCommerce AI
        </Link>
      </div>
    </>
  );
}
