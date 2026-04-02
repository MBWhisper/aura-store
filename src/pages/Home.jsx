import React from 'react';
import { ArrowLeft, Sparkles, Star, ShieldCheck, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import useCartStore from '../store/cartStore';

export default function Home() {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;900&family=Tajawal:wght@400;500;700&display=swap');
        .home-wrap { direction: rtl; font-family: 'Tajawal', sans-serif; }
        .hero-section { min-height: 100vh; display: flex; align-items: center; position: relative; overflow: hidden; padding: 120px 0 80px; background: #04060d; }
        .hero-orb { position: absolute; border-radius: 50%; filter: blur(100px); pointer-events: none; }
        .hero-orb-1 { width: 700px; height: 700px; background: rgba(74,111,227,0.12); top: -200px; right: -200px; }
        .hero-orb-2 { width: 400px; height: 400px; background: rgba(139,92,246,0.1); bottom: -100px; left: -100px; }
        .home-container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
        .hero-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; background: rgba(74,111,227,0.12); border: 1px solid rgba(74,111,227,0.3); color: #818cf8; padding: 6px 16px; border-radius: 50px; font-size: 0.85rem; font-weight: 700; margin-bottom: 24px; }
        .hero-eyebrow .live-dot { width: 8px; height: 8px; border-radius: 50%; background: #818cf8; animation: livePulse 2s infinite; }
        @keyframes livePulse { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
        .hero-h1 { font-family: 'Outfit', sans-serif; font-size: 3.4rem; font-weight: 900; line-height: 1.12; letter-spacing: -0.03em; color: white; margin: 0 0 24px; }
        .hero-h1 span { background: linear-gradient(135deg, #818cf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-p { color: #6b7280; font-size: 1.1rem; line-height: 1.8; max-width: 480px; margin-bottom: 40px; }
        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 48px; }
        .btn-grad { display: inline-flex; align-items: center; gap: 8px; background: linear-gradient(135deg, #4a6fe3, #818cf8); color: white; padding: 14px 30px; border-radius: 50px; font-weight: 700; font-size: 0.95rem; text-decoration: none; border: none; cursor: pointer; box-shadow: 0 8px 28px rgba(74,111,227,0.35); transition: all 0.3s; }
        .btn-grad:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(74,111,227,0.5); }
        .btn-ghost { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: #6b7280; padding: 14px 28px; border-radius: 50px; font-weight: 600; font-size: 0.95rem; text-decoration: none; border: 1px solid rgba(255,255,255,0.1); cursor: pointer; transition: all 0.3s; }
        .btn-ghost:hover { color: white; border-color: rgba(255,255,255,0.25); background: rgba(255,255,255,0.04); }
        .hero-trust { display: flex; gap: 32px; }
        .trust-item { display: flex; flex-direction: column; }
        .trust-num { font-family: 'Outfit', sans-serif; font-size: 1.7rem; font-weight: 900; background: linear-gradient(135deg,#818cf8,#c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .trust-label { color: #374151; font-size: 0.8rem; }
        .hero-image-block { position: relative; }
        .hero-img { width: 100%; border-radius: 24px; object-fit: cover; height: 460px; display: block; filter: brightness(0.85); }
        .hero-float-1 { position: absolute; top: 24px; right: -20px; background: rgba(10,10,20,0.9); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 14px 18px; display: flex; gap: 12px; align-items: center; }
        .hero-float-2 { position: absolute; bottom: 24px; left: -20px; background: rgba(10,10,20,0.9); backdrop-filter: blur(12px); border: 1px solid rgba(74,111,227,0.3); border-radius: 14px; padding: 14px 18px; display: flex; gap: 12px; align-items: center; }
        /* Products */
        .products-section { background: #06080f; padding: 80px 0 100px; }
        .section-header { text-align: center; margin-bottom: 56px; }
        .section-tag { display: inline-flex; align-items: center; gap: 6px; color: #818cf8; font-size: 0.85rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 14px; }
        .section-h2 { font-family: 'Outfit', sans-serif; font-size: 2.4rem; font-weight: 900; color: white; letter-spacing: -0.025em; margin-bottom: 12px; }
        .section-sub { color: #6b7280; font-size: 1rem; }
        .products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .prod-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 20px; overflow: hidden; transition: all 0.35s cubic-bezier(.175,.885,.32,1.275); cursor: pointer; }
        .prod-card:hover { transform: translateY(-8px); border-color: rgba(74,111,227,0.35); box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
        .prod-card-img { aspect-ratio: 1; overflow: hidden; position: relative; }
        .prod-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .prod-card:hover .prod-card-img img { transform: scale(1.07); }
        .prod-card-badge { position: absolute; top: 12px; right: 12px; background: rgba(74,111,227,0.9); backdrop-filter: blur(8px); color: white; font-size: 0.72rem; font-weight: 700; padding: 4px 12px; border-radius: 20px; }
        .prod-card-body { padding: 20px; }
        .prod-cat { color: #4a6fe3; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 6px; }
        .prod-name { color: white; font-size: 1.05rem; font-weight: 700; margin-bottom: 4px; font-family: 'Outfit', sans-serif; }
        .prod-desc { color: #6b7280; font-size: 0.85rem; line-height: 1.6; margin-bottom: 16px; }
        .prod-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; gap: 10px; }
        .prod-price { font-family: 'Outfit', sans-serif; font-size: 1.4rem; font-weight: 900; color: white; }
        .prod-price span { font-size: 0.85rem; color: #6b7280; margin-right: 4px; }
        .add-to-cart-btn { display: flex; align-items: center; gap: 6px; padding: 10px 18px; border-radius: 50px; background: rgba(74,111,227,0.15); border: 1px solid rgba(74,111,227,0.3); color: #818cf8; font-size: 0.85rem; font-weight: 700; cursor: pointer; transition: all 0.25s; white-space: nowrap; }
        .add-to-cart-btn:hover { background: linear-gradient(135deg,#4a6fe3,#818cf8); border-color: transparent; color: white; transform: scale(1.03); }
        .stars { display: flex; gap: 2px; color: #fbbf24; font-size: 0.8rem; margin-bottom: 8px; }
        /* Features Strip */
        .trust-strip { background: rgba(255,255,255,0.02); border-top: 1px solid rgba(255,255,255,0.06); border-bottom: 1px solid rgba(255,255,255,0.06); padding: 40px 0; }
        .trust-strip-inner { display: flex; justify-content: center; gap: 60px; flex-wrap: wrap; }
        .trust-strip-item { display: flex; align-items: center; gap: 12px; color: #6b7280; font-size: 0.9rem; }
        .trust-strip-item svg { color: #4a6fe3; }
        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; gap: 40px; }
          .hero-image-block { display: none; }
          .hero-h1 { font-size: 2.4rem; }
          .products-grid { grid-template-columns: 1fr; }
          .hero-trust { gap: 20px; }
        }
      `}</style>

      <div className="home-wrap">
        {/* ===== HERO ===== */}
        <section className="hero-section">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="home-container">
            <div className="hero-inner">
              <div>
                <div className="hero-eyebrow">
                  <span className="live-dot" />
                  مجموعة الموسم الجديد — متاحة الآن
                </div>
                <h1 className="hero-h1">
                  ارتقِ بأسلوبك مع<br />
                  <span>تصاميم استثنائية</span>
                </h1>
                <p className="hero-p">
                  مجموعة منسقة بعناية من المنتجات الفاخرة التي تعكس ذوقك الرفيع. جودة لا تنتهي، تجربة لا تُنسى.
                </p>
                <div className="hero-actions">
                  <Link to="/shop" className="btn-grad">
                    تصفح التشكيلات <ArrowLeft size={16} />
                  </Link>
                  <Link to="/shop" className="btn-ghost">عروض مميزة</Link>
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 32 }}>
                  <div className="hero-trust">
                    {[['+500', 'منتج فاخر'], ['14 يوم', 'ضمان استرداد'], ['مجاني', 'شحن فوق $100']].map(([n, l]) => (
                      <div className="trust-item" key={l}>
                        <span className="trust-num">{n}</span>
                        <span className="trust-label">{l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hero-image-block">
                <img src="/hero_bg.png" alt="AURA Collection" className="hero-img" loading="lazy" />
                <div className="hero-float-1">
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(74,111,227,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>⌚</div>
                  <div>
                    <div style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem' }}>جديد في المتجر</div>
                    <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>ساعة فاخرة سوداء</div>
                  </div>
                </div>
                <div className="hero-float-2">
                  <div style={{ color: '#43e97b', fontSize: '1.2rem' }}>★</div>
                  <div>
                    <div style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem' }}>4.9 / 5.0</div>
                    <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>من 1,240 تقييم</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== TRUST STRIP ===== */}
        <div className="trust-strip">
          <div className="home-container">
            <div className="trust-strip-inner">
              <div className="trust-strip-item"><ShieldCheck size={20} /><span>ضمان استرداد الأموال 14 يوماً</span></div>
              <div className="trust-strip-item"><Truck size={20} /><span>شحن مجاني للطلبات فوق $100</span></div>
              <div className="trust-strip-item"><Star size={20} /><span>+1,200 تقييم ممتاز من عملائنا</span></div>
              <div className="trust-strip-item"><Sparkles size={20} /><span>منتجات مختارة بعناية فائقة</span></div>
            </div>
          </div>
        </div>

        {/* ===== PRODUCTS ===== */}
        <section className="products-section">
          <div className="home-container">
            <div className="section-header">
              <div className="section-tag"><Sparkles size={13} /> وصل حديثاً</div>
              <h2 className="section-h2">تشكيلتنا المميزة</h2>
              <p className="section-sub">اكتشف أحدث المنتجات التي تُعيد تعريف الفخامة</p>
            </div>
            <div className="products-grid">
              {featuredProducts.map((product, i) => (
                <div className="prod-card" key={product.id} onClick={() => navigate(`/product/${product.id}`)}>
                  <div className="prod-card-img">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <div className="prod-card-badge">{i === 0 ? '🔥 الأكثر مبيعاً' : i === 1 ? '✨ جديد' : '⭐ مميز'}</div>
                  </div>
                  <div className="prod-card-body">
                    <div className="prod-cat">{product.category}</div>
                    <div className="stars">{'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}</div>
                    <div className="prod-name">{product.name}</div>
                    <div className="prod-desc">{product.description}</div>
                    <div className="prod-footer">
                      <div className="prod-price">
                        <span>$</span>{product.price}
                      </div>
                      <button
                        className="add-to-cart-btn"
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      >
                        + أضف للسلة
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 48 }}>
              <Link to="/shop" className="btn-grad" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg, #4a6fe3, #818cf8)', color: 'white', padding: '16px 40px', borderRadius: 50, fontWeight: 700, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 8px 28px rgba(74,111,227,0.3)', transition: 'all 0.3s' }}>
                عرض جميع المنتجات <ArrowLeft size={18} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
