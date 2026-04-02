import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import { products } from '../data/products';
import SEO from '../components/SEO';
import { ShoppingCart, Star, ShieldCheck, Truck, RotateCcw, CreditCard, ChevronRight } from 'lucide-react';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  
  const productInfo = products.find(p => p.id === parseInt(id));
  
  // States for interactive features
  const [activeTab, setActiveTab] = useState('specs');
  const [timeLeft, setTimeLeft] = useState(3600 * 24); // 24 hours fake countdown
  const [mainImage, setMainImage] = useState(productInfo?.image);
  
  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);
  
  if (!productInfo) {
    return <div className="container" style={{padding: '100px 20px', textAlign: 'center', color: 'white'}}>المنتج غير موجود</div>;
  }

  // Formatting timer
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  // Mock Extended Data
  const gallery = [productInfo.image, 'https://picsum.photos/400/400?random=1', 'https://picsum.photos/400/400?random=2'];
  const rating = 4.8;
  const reviewsCount = 124;

  // SEO Schema Generation
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": productInfo.name,
    "image": productInfo.image,
    "description": `احصل على ${productInfo.name} بأفضل الأسعار المتاحة. مميزات رائعة وتصميم فاخر.`,
    "sku": `AURA-${productInfo.id}`,
    "offers": {
      "@type": "Offer",
      "url": window.location.href,
      "priceCurrency": "SAR",
      "price": productInfo.price,
      "priceValidUntil": "2024-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": rating,
      "reviewCount": reviewsCount
    }
  };

  const handleBuyNow = () => {
    addToCart(productInfo);
    navigate('/checkout'); // 1-Click Checkout Experience
  };

  return (
    <>
      <SEO 
        title={productInfo.name} 
        description={`اشترِ ${productInfo.name} بـ $${productInfo.price}. تسوق الآن مع ضمان AURA الذهبي وتوصيل مجاني.`} 
        schema={productSchema} 
      />
      
      <div className="product-page-container fade-in" style={{paddingTop: '100px', paddingBottom: '120px', minHeight: '100vh', background: 'var(--bg-dark)'}}>
        <div className="container">
          
          {/* Breadcrumbs */}
          <div style={{fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px'}}>
            <span style={{cursor: 'pointer'}} onClick={() => navigate('/store')}>المتجر</span>
            <ChevronRight size={14} />
            <span style={{cursor: 'pointer'}} onClick={() => navigate('/shop')}>جميع المنتجات</span>
            <ChevronRight size={14} />
            <span style={{color: 'white'}}>{productInfo.name}</span>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '40px', alignItems: 'start'}} className="product-grid-mobile">
            
            {/* Gallery Column */}
            <div className="product-gallery">
              <div style={{borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--bg-card)', border: '1px solid var(--border)', aspectRatio: '1/1', position: 'relative'}}>
                <img src={mainImage} alt={productInfo.name} style={{width: '100%', height: '100%', objectFit: 'contain', padding: '20px', transition: 'all 0.3s ease'}} loading="lazy" />
                {/* Sale Badge */}
                <div style={{position: 'absolute', top: '15px', right: '15px', background: '#FF4757', color: 'white', padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold'}}>خصم حصري</div>
              </div>
              <div style={{display: 'flex', gap: '10px', marginTop: '15px'}}>
                {gallery.map((img, idx) => (
                  <div key={idx} onClick={() => setMainImage(img)} style={{width: '80px', height: '80px', borderRadius: 'var(--radius-md)', border: mainImage === img ? '2px solid var(--primary-light)' : '1px solid var(--border)', cursor: 'pointer', overflow: 'hidden', opacity: mainImage === img ? 1 : 0.6}}>
                    <img src={img} alt="thumbnail" style={{width: '100%', height: '100%', objectFit: 'contain'}} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>

            {/* Details Column */}
            <div className="product-details">
              <h1 style={{fontSize: '2.5rem', fontWeight: 800, marginBottom: '10px', color: 'white'}}>{productInfo.name}</h1>
              
              <div style={{display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px'}}>
                <div style={{display: 'flex', color: '#FFA502'}}>
                  <Star fill="currentColor" size={18} />
                  <Star fill="currentColor" size={18} />
                  <Star fill="currentColor" size={18} />
                  <Star fill="currentColor" size={18} />
                  <Star fill="currentColor" size={18} />
                </div>
                <span style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>{rating} ({reviewsCount} تقييم موثق)</span>
              </div>

              <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-light)', marginBottom: '15px'}}>
                ${productInfo.price} 
                <span style={{fontSize: '1.2rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginRight: '15px'}}>${(productInfo.price * 1.3).toFixed(2)}</span>
              </div>

              <p style={{color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '25px', fontSize: '1.05rem'}}>
                هذا المنتج مصمم خصيصاً لتلبية احتياجاتك بأعلى معايير الجودة العالمية. يتميز بتصميم عصري يدمج بين الفخامة والأداء العملي، مما يجعله الخيار الأول لعملائنا المميزين.
              </p>

              {/* Urgency / FOMO Timer */}
              <div style={{background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255, 71, 87, 0.3)', borderRadius: 'var(--radius-md)', padding: '15px', marginBottom: '25px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div>
                  <div style={{color: '#FF4757', fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px'}}>🔥 العرض ينتهي قريباً</div>
                  <div style={{color: 'white', fontSize: '0.8rem'}}>سارع بالطلب قبل نفاد الكمية (باقي 3 قطع فقط)</div>
                </div>
                <div style={{display: 'flex', gap: '8px', color: 'white', fontWeight: 800}}>
                  <div style={{background: '#FF4757', padding: '5px 10px', borderRadius: '5px'}}>{hours}h</div>:
                  <div style={{background: '#FF4757', padding: '5px 10px', borderRadius: '5px'}}>{minutes}m</div>:
                  <div style={{background: '#FF4757', padding: '5px 10px', borderRadius: '5px'}}>{seconds}s</div>
                </div>
              </div>

              <div style={{display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)'}}>
                  <ShieldCheck size={20} color="var(--primary-light)" /> <span>ضمان استرداد الأموال لمدة 30 يوماً</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)'}}>
                  <Truck size={20} color="var(--primary-light)" /> <span>توصيل سريع مجاني للطلبات فوق $100</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)'}}>
                  <RotateCcw size={20} color="var(--primary-light)" /> <span>سياسة إرجاع مرنة وسهلة</span>
                </div>
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}} className="product-actions-desktop">
                <button 
                  onClick={() => addToCart(productInfo)}
                  className="btn btn-outline" 
                  style={{width: '100%', height: '54px', fontSize: '1.1rem'}}
                >
                  <ShoppingCart size={20} style={{marginLeft: '10px'}} /> 
                  أضف للسلة
                </button>
                <button 
                  onClick={handleBuyNow}
                  className="btn btn-primary" 
                  style={{width: '100%', height: '54px', fontSize: '1.1rem', background: 'linear-gradient(135deg, #FF6584, #FF8C69)', border: 'none'}}
                >
                  <CreditCard size={20} style={{marginLeft: '10px'}} /> 
                  شراء فوراً (1-Click)
                </button>
              </div>

            </div>
          </div>

          {/* Tabs Section for Specs & Reviews */}
          <div style={{marginTop: '60px', overflow: 'hidden'}}>
            <div style={{display: 'flex', borderBottom: '1px solid var(--border)', gap: '30px'}}>
              <button onClick={() => setActiveTab('specs')} style={{background: 'none', border: 'none', color: activeTab === 'specs' ? 'var(--primary-light)' : 'var(--text-muted)', fontSize: '1.1rem', fontWeight: 600, paddingBottom: '15px', borderBottom: activeTab === 'specs' ? '3px solid var(--primary-light)' : '3px solid transparent', cursor: 'pointer', transition: 'all 0.3s'}}>المواصفات التقنية</button>
              <button onClick={() => setActiveTab('reviews')} style={{background: 'none', border: 'none', color: activeTab === 'reviews' ? 'var(--primary-light)' : 'var(--text-muted)', fontSize: '1.1rem', fontWeight: 600, paddingBottom: '15px', borderBottom: activeTab === 'reviews' ? '3px solid var(--primary-light)' : '3px solid transparent', cursor: 'pointer', transition: 'all 0.3s'}}>مراجعات العملاء ({reviewsCount})</button>
              <button onClick={() => setActiveTab('faq')} style={{background: 'none', border: 'none', color: activeTab === 'faq' ? 'var(--primary-light)' : 'var(--text-muted)', fontSize: '1.1rem', fontWeight: 600, paddingBottom: '15px', borderBottom: activeTab === 'faq' ? '3px solid var(--primary-light)' : '3px solid transparent', cursor: 'pointer', transition: 'all 0.3s'}}>الأسئلة الشائعة</button>
            </div>
            
            <div style={{padding: '30px 0', color: 'var(--text-secondary)', lineHeight: '1.8'}}>
              {activeTab === 'specs' && (
                <div className="fade-in">
                  <table style={{width: '100%', borderCollapse: 'collapse'}}>
                    <tbody>
                      <tr style={{borderBottom: '1px solid var(--border)'}}><td style={{padding: '15px', width: '30%', fontWeight: 600, color: 'white'}}>العلامة التجارية</td><td style={{padding: '15px'}}>AURA Premium</td></tr>
                      <tr style={{borderBottom: '1px solid var(--border)'}}><td style={{padding: '15px', fontWeight: 600, color: 'white'}}>المادة المصنعة</td><td style={{padding: '15px'}}>مواد معاد تدويرها وصديقة للبيئة 100%</td></tr>
                      <tr><td style={{padding: '15px', fontWeight: 600, color: 'white'}}>التصنيف</td><td style={{padding: '15px'}}>{productInfo.category}</td></tr>
                    </tbody>
                  </table>
                </div>
              )}
              {activeTab === 'reviews' && (
                <div className="fade-in">
                  <div style={{background: 'var(--bg-card)', padding: '20px', borderRadius: 'var(--radius-md)', marginBottom: '15px'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}><strong style={{color: 'white'}}>خالد عبدالرحمن</strong><span style={{color: 'var(--text-muted)'}}>منذ يومين</span></div>
                    <div style={{color: '#FFA502', marginBottom: '10px'}}>★★★★★</div>
                    <p>"منتج رائع جداً، الجودة تفوقت على توقعاتي بكثير والتوصيل كان سريعاً. أنصح به بشدة لكل من يبحث عن الفخامة."</p>
                  </div>
                  <div style={{background: 'var(--bg-card)', padding: '20px', borderRadius: 'var(--radius-md)'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}><strong style={{color: 'white'}}>سارة الميمان</strong><span style={{color: 'var(--text-muted)'}}>منذ أسبوع</span></div>
                    <div style={{color: '#FFA502', marginBottom: '10px'}}>★★★★★</div>
                    <p>"التغليف مذهل والمنتج يطابق الصور وتجربة الشراء من الموقع كانت الأسهل بالنسبة لي بفضل خاصية الشراء بنقرة واحدة."</p>
                  </div>
                </div>
              )}
              {activeTab === 'faq' && (
                <div className="fade-in">
                  <h4 style={{color: 'white', marginBottom: '10px'}}>هل المنتج مشمول بالضمان؟</h4>
                  <p style={{marginBottom: '20px'}}>نعم، نوفر ضماناً حقيقياً لمدة سنة كاملة ضد جميع عيوب الصناعة لراحتك التامة.</p>
                  <h4 style={{color: 'white', marginBottom: '10px'}}>كم يستغرق الشحن لموقعي؟</h4>
                  <p>عادة ما يستغرق الشحن بين 24 إلى 48 ساعة كحد أقصى داخل المدن الكبرى.</p>
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>

      {/* Mobile Sticky Bottom CTA (Mobile-first UX requirement) */}
      <div className="mobile-sticky-cta" style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, background: 'rgba(15, 23, 42, 0.95)', 
        backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(255,255,255,0.1)', 
        padding: '15px 20px', display: 'flex', gap: '10px', zIndex: 1000
      }}>
        <button onClick={() => addToCart(productInfo)} className="btn btn-outline" style={{flex: 1, padding: '12px', display: 'flex', justifyContent: 'center'}}>
          <ShoppingCart size={20} />
        </button>
        <button onClick={handleBuyNow} className="btn btn-primary" style={{flex: 3, padding: '12px', background: 'linear-gradient(135deg, #FF6584, #FF8C69)', border: 'none', fontWeight: 700}}>
          شراء بـ ${productInfo.price}
        </button>
      </div>
    </>
  );
}
