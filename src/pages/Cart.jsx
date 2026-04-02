import React from 'react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';

export default function Cart() {
  // تم تصحيح أسماء المتغيرات للعمل بالتوافق مع التحديث الأخير لـ Zustand
  const { cart, total, removeFromCart, updateQuantity } = useCartStore();

  return (
    <div className="container fade-in" style={{paddingTop: '120px', minHeight: '80vh', paddingBottom: '120px'}}>
      <h1 className="section-title">سلة المشتريات</h1>
      
      {!cart || cart.length === 0 ? (
         <div style={{textAlign: 'center', marginTop: '100px'}}>
            <h2>سلتك فارغة حالياً</h2>
            <Link to="/shop"><button className="primary-btn" style={{marginTop: '20px', padding: '15px 40px'}}>العودة للتسوق</button></Link>
         </div>
      ) : (
        <div style={{display: 'flex', gap: '30px', flexWrap: 'wrap'}}>
          <div style={{flex: '2', display: 'flex', flexDirection: 'column', gap: '20px', minWidth: '300px'}}>
             {cart.map(item => (
                <div key={item.id} className="glass" style={{display: 'flex', padding: '20px', alignItems: 'center', gap: '20px', flexWrap: 'wrap'}}>
                   <img src={item.image} style={{width: '90px', height: '90px', borderRadius: '10px', objectFit: 'contain', background: 'var(--bg-dark)', padding: '5px'}} alt={item.name} />
                   <div style={{flex: 1, minWidth: '150px'}}>
                      <h3 style={{margin: '0 0 5px 0', fontSize: '1.2rem'}}>{item.name}</h3>
                      <p className="product-cat" style={{margin: 0}}>{item.category}</p>
                   </div>
                   <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                      <button className="glass" style={{padding: '5px', width: '35px', height: '35px', borderRadius: '50%', color:'white', cursor: 'pointer', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}} onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span style={{fontWeight: 'bold', fontSize: '1.1rem'}}>{item.quantity}</span>
                      <button className="glass" style={{padding: '5px', width: '35px', height: '35px', borderRadius: '50%', color:'white', cursor: 'pointer', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}} onClick={() => updateQuantity(item.id, 1)}>+</button>
                   </div>
                   <div style={{width: '90px', textAlign: 'left', fontSize: '1.2rem', fontWeight: 600, color: '#4a6fe3'}}>${(item.price * item.quantity).toFixed(2)}</div>
                   <button onClick={() => removeFromCart(item.id)} style={{background: 'none', border: 'none', color: '#ff4757', cursor: 'pointer', fontWeight: 'bold', padding: '10px'}}>x إزالة</button>
                </div>
             ))}
          </div>
          
          <div className="glass" style={{flex: '1', padding: '30px', height: 'fit-content', minWidth: '300px', position: 'sticky', top: '100px'}}>
             <h2 style={{marginTop: 0}}>ملخص الطلب</h2>
             <hr style={{borderColor: 'var(--panel-border)', margin: '20px 0'}} />
             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '1.1rem', color: 'var(--text-secondary)'}}>
                <span>المجموع الفرعي:</span>
                <span>${total.toFixed(2)}</span>
             </div>
             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '1.1rem', color: 'var(--text-secondary)'}}>
                <span>الضرائب والشحن:</span>
                <span>محسوبة عند الدفع</span>
             </div>
             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '1.4rem'}}>
                <span>الإجمالي:</span>
                <span style={{color: '#4a6fe3', fontWeight: 'bold'}}>${total.toFixed(2)}</span>
             </div>
             <p style={{color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '30px'}}>عملية الدفع محمية بتشفير 256-bit SSL</p>
             <Link to="/checkout" style={{width: '100%'}}>
               <button className="primary-btn" style={{width: '100%', padding: '15px', fontSize: '1.1rem', display: 'flex', justifyContent: 'center'}}>إتمام الدفع الآمن</button>
             </Link>
          </div>
        </div>
      )}
    </div>
  );
}
