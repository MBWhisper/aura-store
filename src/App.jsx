import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AuraStore from './pages/ClawCommerce';
import Product from './pages/Product';
import useCartStore from './store/cartStore';

function Layout() {
  const location = useLocation();
  const notification = useCartStore(state => state.notification);
  const [showScroll, setShowScroll] = React.useState(false);

  // Hide store navbar on Aura Store landing page
  const isLandingPage = location.pathname === '/';
  
  React.useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {!isLandingPage && <Navbar />}

      {/* Smart Interaction: Toast Notification for add to cart */}
      {notification && (
        <div style={{
          position: 'fixed', top: '100px', left: '50%', transform: 'translateX(-50%)', 
          background: 'rgba(67, 233, 123, 0.95)', color: '#0f172a', padding: '15px 30px', 
          borderRadius: '50px', fontWeight: 'bold', zIndex: 9999,
          boxShadow: '0 10px 25px rgba(67,233,123,0.3)', backdropFilter: 'blur(5px)'
        }} className="fade-in">
          {notification}
        </div>
      )}

      {/* Back to Top */}
      {showScroll && !isLandingPage && (
        <button onClick={scrollTop} style={{
          position: 'fixed', bottom: '80px', right: '30px', background: 'var(--primary-light)', 
          color: 'white', border: 'none', borderRadius: '50%', width: '50px', height: '50px', 
          fontSize: '24px', cursor: 'pointer', zIndex: 1000, boxShadow: '0 5px 15px rgba(74, 111, 227, 0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} className="fade-in" aria-label="العودة للأعلى">
          ↑
        </button>
      )}

      <Routes>
        <Route path="/" element={<AuraStore />} />
        <Route path="/store" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
