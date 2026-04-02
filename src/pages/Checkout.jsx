import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import { CreditCard, CheckCircle } from 'lucide-react';

export default function Checkout() {
  const { cart, total, clearCart } = useCartStore();
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
  };

  const inputStyle = {
    padding: '16px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    color: 'white',
    width: '100%',
    fontFamily: 'inherit',
    outline: 'none',
    fontSize: '1rem'
  };

  if (isSuccess) {
    return (
      <div className="container fade-in" style={{paddingTop: '150px', textAlign: 'center', minHeight: '80vh', paddingBottom: '100px'}}>
         <CheckCircle size={80} color="#43e97b" style={{margin: '0 auto 20px'}} />
         <h1 style={{color: '#43e97b', fontSize: '2.5rem', marginBottom: '20px'}}>تم استلام طلبك بنجاح! 🎉</h1>
         <p style={{fontSize: '1.2rem', marginBottom: '40px', color: 'var(--text-secondary)'}}>شكراً لاختيارك AURA. سنقوم بتجهيز شحنتك فوراً وسيصلك إيميل بالتفاصيل.</p>
         <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
           <button onClick={() => navigate('/store')} className="primary-btn" style={{padding: '15px 40px'}}>العودة للرئيسية</button>
           <button onClick={() => navigate('/shop')} className="btn btn-outline" style={{padding: '15px 40px'}}>مواصلة التسوق</button>
         </div>
      </div>
    );
  }

  return (
    <div className="container fade-in" style={{paddingTop: '120px', minHeight: '80vh', paddingBottom: '120px'}}>
      <h1 className="section-title">إتمام الدفع الآمن</h1>
      
      {!cart || cart.length === 0 ? (
        <div style={{textAlign: 'center', marginTop: '50px'}}>
          <p style={{fontSize: '1.2rem', marginBottom: '20px'}}>سلتك فارغة وعملية الدفع غير متاحة.</p>
          <Link to="/shop"><button className="primary-btn">الذهاب للمتجر</button></Link>
        </div>
      ) : (
        <div style={{display: 'flex', gap: '40px', flexWrap: 'wrap-reverse'}}>
          <form className="glass" style={{flex: '2', padding: '40px 30px', minWidth: '300px'}} onSubmit={handleCheckout}>
             <h2 style={{marginTop: 0, marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px'}}><CreditCard size={24} color="#4a6fe3" /> بيانات الشحن والدفع</h2>
             
             <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px'}}>
                <input required type="text" placeholder="الاسم الأول" style={inputStyle} />
                <input required type="text" placeholder="الاسم الأخير" style={inputStyle} />
                <input required type="email" placeholder="البريد الإلكتروني للإيصال" style={{...inputStyle, gridColumn: '1 / -1'}} />
                <input required type="text" placeholder="العنوان ورقم المنزل" style={{...inputStyle, gridColumn: '1 / -1'}} />
                
                <div style={{gridColumn: '1 / -1', marginTop: '20px'}}>
                  <h3 style={{fontSize: '1.1rem', marginBottom: '15px'}}>بيانات البطاقة</h3>
                  <div style={{position: 'relative'}}>
                    <input required type="text" placeholder="•••• •••• •••• •••• (وهمي للتجربة)" style={{...inputStyle, marginBottom: '15px', paddingLeft: '45px'}} />
                    <CreditCard size={20} color="var(--text-muted)" style={{position: 'absolute', left: '15px', top: '16px'}} />
                  </div>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
                    <input required type="text" placeholder="MM/YY" style={inputStyle} />
                    <input required type="text" placeholder="CVC" style={inputStyle} />
                  </div>
                </div>
             </div>
             
             <button type="submit" className="primary-btn" style={{marginTop: '40px', width: '100%', padding: '18px', fontSize: '1.1rem', background: 'linear-gradient(135deg, #4a6fe3, #8b5cf6)', border: 'none', boxShadow: '0 10px 30px rgba(74, 111, 227, 0.4)'}}>
               تأكيد ودفع ${total.toFixed(2)} بنقرة واحدة
             </button>
             <div style={{textAlign: 'center', marginTop: '15px', fontSize: '0.85rem', color: 'var(--text-muted)'}}>
               🔒 جميع مدفوعاتك مشفرة ومؤمنة بالكامل
             </div>
          </form>

          <div className="glass" style={{flex: '1', padding: '30px', height: 'fit-content', minWidth: '300px', position: 'sticky', top: '100px'}}>
             <h3 style={{marginTop: 0}}>مراجعة المنتجات ({cart.length})</h3>
             <hr style={{borderColor: 'var(--panel-border)', margin: '20px 0'}} />
             
             <div style={{maxHeight: '300px', overflowY: 'auto', paddingRight: '10px', marginBottom: '20px'}}>
               {cart.map(item => (
                  <div key={item.id} style={{display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px'}}>
                      <div style={{width: '60px', height: '60px', background: 'var(--bg-dark)', borderRadius: '8px', padding: '5px'}}>
                        <img src={item.image} style={{width: '100%', height: '100%', objectFit: 'contain'}} alt={item.name} />
                      </div>
                      <div style={{flex: 1}}>
                        <div style={{fontSize: '0.9rem', fontWeight: 'bold'}}>{item.name}</div>
                        <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>الكمية: {item.quantity}</div>
                      </div>
                      <span style={{color: '#4a6fe3', fontWeight: 'bold'}}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
               ))}
             </div>
             
             <hr style={{borderColor: 'var(--panel-border)', margin: '15px 0'}} />
             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: 'var(--text-secondary)'}}>
                <span>المجموع الفرعي</span>
                <span>${total.toFixed(2)}</span>
             </div>
             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: 'var(--text-secondary)'}}>
                <span>الشحن (أكسبريس)</span>
                <span style={{color: '#43e97b'}}>مجاناً</span>
             </div>
             <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.4rem'}}>
                <span>الإجمالي</span>
                <span style={{color: '#4a6fe3'}}>${total.toFixed(2)}</span>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
