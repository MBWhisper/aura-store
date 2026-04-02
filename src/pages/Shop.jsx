import React, { useState } from 'react';
import { products } from '../data/products';
import useCartStore from '../store/cartStore';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, SlidersHorizontal } from 'lucide-react';

export default function Shop() {
  const addToCart = useCartStore((state) => state.addToCart);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState(1000);

  const filteredProducts = products.filter(p => 
    (p.name.includes(searchTerm) || p.category.includes(searchTerm)) &&
    p.price <= priceRange
  );

  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'ar-SA';
      recognition.onstart = () => alert("تحدث الآن... أنا أستمع 🎤");
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchTerm(transcript);
      };
      recognition.start();
    } else {
      alert("عذراً، متصفحك لا يدعم البحث الصوتي.");
    }
  };

  return (
    <div className="container" style={{paddingTop: '120px', minHeight: '80vh', paddingBottom: '100px'}}>
      <h1 className="section-title" style={{margin: '0 0 30px 0'}}>المجموعات المتكاملة</h1>
      
      {/* Advanced Search & Filters */}
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '40px'}} className="filters-responsive">
        
        <div style={{position: 'relative', flex: '1 1 300px'}}>
          <input 
            type="text" 
            placeholder="ابحث بالنص أو اضغط للتحدث..." 
            className="glass"
            style={{padding: '15px 50px', color: 'white', width: '100%', outline: 'none', fontSize: '1.1rem'}}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search size={20} style={{position: 'absolute', right: '15px', top: '15px', color: 'var(--text-muted)'}} />
          <button onClick={startVoiceSearch} style={{position: 'absolute', left: '10px', top: '10px', background: 'none', border: 'none', color: 'var(--primary-light)', cursor: 'pointer', padding: '5px'}}>
            <Mic size={24} color="#4a6fe3" />
          </button>
        </div>

        <div className="glass" style={{padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '15px', flex: '1 1 250px'}}>
          <SlidersHorizontal size={20} color="var(--text-muted)" />
          <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '5px'}}>
              <span>السعر حتى:</span>
              <span style={{color: '#4a6fe3', fontWeight: 'bold'}}>${priceRange}</span>
            </div>
            <input type="range" min="10" max="1000" step="10" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} style={{width: '100%', cursor: 'pointer'}} />
          </div>
        </div>

      </div>

      {filteredProducts.length === 0 ? (
         <p style={{textAlign: 'center', color: 'var(--text-secondary)'}}>لم يتم العثور على منتجات مطابقة للبحث أو للسعر المحدد.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="glass product-card" key={product.id}>
              <div className="product-img-wrapper" onClick={() => navigate(`/product/${product.id}`)} style={{cursor: 'pointer'}}>
                <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
              </div>
              <div className="product-info">
                <div>
                  <h3 className="product-name" onClick={() => navigate(`/product/${product.id}`)} style={{cursor: 'pointer'}}>{product.name}</h3>
                  <p className="product-cat">{product.category}</p>
                </div>
                <div className="product-price">${product.price}</div>
              </div>
              <button 
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                إضافة للسلة
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
