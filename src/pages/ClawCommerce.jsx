import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// ==================== Animated Counter ====================
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const duration = 1800;
        const step = Math.ceil(target / (duration / 16));
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(start);
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ==================== AURA Store Landing Page ====================
export default function AuraStore() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeAgent, setActiveAgent] = useState('sales');
  const [billingCycle, setBillingCycle] = useState('monthly');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const agents = {
    sales: {
      icon: '🛒', title: 'وكيل المبيعات', color: '#6c63ff',
      desc: 'يحلل سلوك المشترين ويقترح عروض مخصصة لكل عميل في الوقت الفعلي لزيادة معدل التحويل.',
      stats: [{ label: 'زيادة المبيعات', value: '+35%' }, { label: 'سلة محفوظة', value: '127' }, { label: 'رضا العملاء', value: '4.9★' }],
      messages: ['لقد حللت بيانات متجرك واكتشفت فرصة لزيادة المبيعات بنسبة 35% هذا الشهر. هل تريد الخطة؟', 'بناءً على 1,247 عميل: فعّل Upsell على المنتجات الأكثر مشاهدة • تذكيرات السلات المتروكة (127 سلة) • خصم 10% على المنتجات البطيئة.'],
    },
    inventory: {
      icon: '📦', title: 'وكيل المخزون', color: '#43e97b',
      desc: 'يتنبأ بالطلب ويُعيد الطلب تلقائياً ويُحسّن مستويات المخزون باستخدام خوارزميات ML.',
      stats: [{ label: 'توفير خسائر', value: '60K ر.س' }, { label: 'دقة التنبؤ', value: '94%' }, { label: 'أوامر تلقائية', value: '48' }],
      messages: ['تنبيه: منتج "قميص أبيض XL" سينفد خلال 3 أيام بناءً على معدل المبيعات الحالي.', 'تم إنشاء أمر شراء تلقائي لـ 200 قطعة من المورد الأفضل سعراً. وفرت 8% مقارنة بالأسعار العادية.'],
    },
    marketing: {
      icon: '📢', title: 'وكيل التسويق', color: '#ff6584',
      desc: 'يُنشئ حملات تسويقية مخصصة ويُدير الإعلانات ويُحسّن ROI تلقائياً عبر جميع القنوات.',
      stats: [{ label: 'ROI الحملات', value: '+180%' }, { label: 'عملاء مستهدفون', value: '5,200' }, { label: 'معدل الفتح', value: '32%' }],
      messages: ['رمضان قادم! خططت لحملة مخصصة تستهدف 5,200 عميل من قاعدة بياناتك بناءً على مشترياتهم السابقة.', 'أطلقت إعلان Instagram مخصص لشريحة "الأمهات 25-40" مع عرض خاص. التكلفة لكل نقرة: 0.45 ر.س.'],
    },
    support: {
      icon: '🎧', title: 'وكيل الدعم', color: '#38f9d7',
      desc: 'يرد على العملاء فورياً عبر WhatsApp وTelegram والدردشة المباشرة على مدار 24/7.',
      stats: [{ label: 'وقت الرد', value: '<2 ثانية' }, { label: 'رضا العملاء', value: '97%' }, { label: 'تذاكر محلولة', value: '1,840' }],
      messages: ['عميل يسأل عن حالة طلبه #4521 الآن. الطلب في مرحلة الشحن، متوقع وصوله غداً. أرسل له تحديث؟', 'جاري الرد التلقائي على 12 رسالة WhatsApp الواردة. كل الاستفسارات تحل دون تدخل منك.'],
    },
  };

  const cur = agents[activeAgent];

  return (
    <div style={{ fontFamily: "'Cairo', 'Tajawal', sans-serif", direction: 'rtl', background: '#04060d', color: '#e2e8f0', overflowX: 'hidden' }}>

      {/* ========== GLOBAL STYLES ========== */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Tajawal:wght@400;500;700&display=swap');
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #04060d; }
        ::-webkit-scrollbar-thumb { background: #2a2f45; border-radius: 10px; }
        .cc-btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          background: linear-gradient(135deg, #6c63ff, #a855f7);
          color: white; padding: 14px 32px; border-radius: 50px;
          font-weight: 700; font-size: 1rem; text-decoration: none;
          border: none; cursor: pointer;
          box-shadow: 0 8px 30px rgba(108,99,255,0.4);
          transition: all 0.3s ease;
        }
        .cc-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 14px 40px rgba(108,99,255,0.55); }
        .cc-btn-outline {
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: #a1a8bf; padding: 14px 32px; border-radius: 50px;
          font-weight: 600; font-size: 1rem; text-decoration: none;
          border: 1px solid rgba(255,255,255,0.12); cursor: pointer;
          transition: all 0.3s ease;
        }
        .cc-btn-outline:hover { color: white; border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.05); }
        .cc-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(108,99,255,0.12); border: 1px solid rgba(108,99,255,0.3); color: #a78bfa; padding: 6px 16px; border-radius: 50px; font-size: 0.85rem; font-weight: 600; }
        .cc-badge .dot { width: 6px; height: 6px; border-radius: 50%; background: #a78bfa; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
        .cc-card { background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; transition: all 0.3s ease; }
        .cc-card:hover { border-color: rgba(108,99,255,0.35); background: rgba(108,99,255,0.06); transform: translateY(-5px); }
        .orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
        .section { padding: 100px 0; }
        .cc-container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }
        .agent-tab { display: flex; align-items: center; gap: 14px; padding: 16px 20px; border-radius: 14px; cursor: pointer; border: 1px solid transparent; transition: all 0.25s; }
        .agent-tab:hover { background: rgba(255,255,255,0.04); }
        .agent-tab.active { background: rgba(108,99,255,0.1); border-color: rgba(108,99,255,0.3); }
        .pricing-card { background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.08); border-radius: 24px; padding: 36px; display: flex; flex-direction: column; transition: all 0.3s; }
        .pricing-card:hover { border-color: rgba(108,99,255,0.3); transform: translateY(-5px); }
        .pricing-card.featured { background: linear-gradient(160deg, rgba(108,99,255,0.15), rgba(168,85,247,0.08)); border-color: rgba(108,99,255,0.5); position: relative; }
        .check-item { display: flex; align-items: center; gap: 10px; color: #94a3b8; font-size: 0.95rem; margin-bottom: 12px; }
        .check-circle { width: 20px; height: 20px; border-radius: 50%; background: rgba(67,233,123,0.15); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.65rem; color: #43e97b; }
        .chat-bubble { background: rgba(255,255,255,0.06); border-radius: 14px; padding: 12px 16px; font-size: 0.88rem; line-height: 1.7; color: #c8d0e0; max-width: 85%; }
        .chat-bubble.user { background: rgba(108,99,255,0.2); color: #ddd6fe; margin-right: auto; margin-left: 0; }
        .blink { animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }
        @media (max-width: 900px) {
          .grid-3 { grid-template-columns: 1fr; }
          .grid-2 { grid-template-columns: 1fr; }
          .hero-grid { grid-template-columns: 1fr !important; }
          .agents-layout { grid-template-columns: 1fr !important; }
          .hero-visual-block { display: none !important; }
          .hero-title-big { font-size: 2.8rem !important; }
          .pricing-grid { grid-template-columns: 1fr !important; }
          .cc-nav-links { display: none !important; }
        }
      `}</style>

      {/* ========== NAVBAR ========== */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
        padding: '0 24px',
        background: scrolled ? 'rgba(4,6,13,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <a href="#" style={{ fontSize: '1.45rem', fontWeight: 900, textDecoration: 'none', color: 'white', letterSpacing: '-0.05em' }}>
            AURA Store.
          </a>
          <div className="cc-nav-links" style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
            {['الرئيسية', 'المميزات', 'الوكلاء', 'الأسعار'].map((label, i) => (
              <a key={i} href={`#${['home', 'features', 'agents', 'pricing'][i]}`} style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>
                {label}
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Link to="/store" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', padding: '8px 20px', borderRadius: 50, border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.target.style.color='#fff'; e.target.style.borderColor='rgba(255,255,255,0.25)'; }}
              onMouseLeave={e => { e.target.style.color='#94a3b8'; e.target.style.borderColor='rgba(255,255,255,0.1)'; }}>
              المتجر 🛍
            </Link>
            <a href="#pricing" className="cc-btn-primary" style={{ padding: '9px 22px', fontSize: '0.9rem' }}>ابدأ مجاناً</a>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 100 }}>
        <div className="orb" style={{ width: 600, height: 600, background: 'rgba(108,99,255,0.18)', top: -100, right: -150 }} />
        <div className="orb" style={{ width: 400, height: 400, background: 'rgba(56,249,215,0.1)', bottom: 0, left: -100 }} />
        <div className="orb" style={{ width: 300, height: 300, background: 'rgba(168,85,247,0.12)', top: '50%', left: '40%' }} />

        {/* Grid pattern */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)' }} />

        <div className="cc-container">
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            {/* Text */}
            <div>
              <span className="cc-badge" style={{ marginBottom: 28, display: 'inline-flex' }}>
                <span className="dot" /> منصة SaaS الأكثر ذكاءً في المنطقة
              </span>
              <h1 className="hero-title-big" style={{ fontSize: '3.6rem', lineHeight: 1.15, fontWeight: 900, marginBottom: 24, margin: '0 0 24px 0' }}>
                أدر متجرك<br />
                <span style={{ background: 'linear-gradient(135deg, #a78bfa, #38bdf8, #43e97b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>بوكلاء ذكاء اصطناعي</span>
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '1.15rem', lineHeight: 1.8, marginBottom: 40, maxWidth: 520 }}>
                ClawCommerce يوفر لك فريقاً من الوكلاء الذكيين المتخصصين لإدارة مبيعاتك، مخزونك، تسويقك، ودعم عملائك — على مدار الساعة وبدون توقف.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 56 }}>
                <a href="#pricing" className="cc-btn-primary">
                  🚀 ابدأ تجربتك المجانية
                </a>
                <a href="#agents" className="cc-btn-outline">
                  ▶ شاهد كيف يعمل
                </a>
              </div>
              <div style={{ display: 'flex', gap: 48, borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 32 }}>
                {[['15,000+', 'متجر نشط'], ['500M+', 'ريال إيرادات'], ['99.9%', 'وقت التشغيل']].map(([num, label]) => (
                  <div key={label}>
                    <div style={{ fontSize: '1.8rem', fontWeight: 900, background: 'linear-gradient(135deg, #a78bfa, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{num}</div>
                    <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: 4 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Visual */}
            <div className="hero-visual-block" style={{ position: 'relative' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 24, backdropFilter: 'blur(12px)', boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />)}
                  <span style={{ color: '#475569', fontSize: '0.8rem', marginRight: 'auto' }}>ClawCommerce Dashboard</span>
                </div>
                {/* Metric cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
                  {[['1,247', 'الطلبات', '#43e97b'], ['98.5K', 'الإيرادات', '#a78bfa'], ['4.9★', 'التقييم', '#38bdf8']].map(([v, l, c]) => (
                    <div key={l} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: 14, textAlign: 'center' }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800, color: c }}>{v}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>{l}</div>
                    </div>
                  ))}
                </div>
                {/* Chart bars */}
                <div style={{ height: 100, display: 'flex', alignItems: 'flex-end', gap: 6, marginBottom: 20 }}>
                  {[40,65,45,80,55,90,70,85,60,95,75,100].map((h, i) => (
                    <div key={i} style={{ flex: 1, height: `${h}%`, background: `linear-gradient(to top, rgba(108,99,255,0.8), rgba(168,85,247,0.4))`, borderRadius: '4px 4px 0 0', transition: 'height 0.3s' }} />
                  ))}
                </div>
                {/* AI Status */}
                {[['🤖 وكيل المبيعات', '#43e97b'], ['📦 وكيل المخزون', '#43e97b'], ['📢 وكيل التسويق', '#fbbf24']].map(([label, c]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{label}</span>
                    <span style={{ background: `${c}22`, color: c, fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>نشط</span>
                  </div>
                ))}
              </div>
              {/* Floating cards */}
              <div style={{ position: 'absolute', top: -20, left: -30, background: 'rgba(67,233,123,0.1)', border: '1px solid rgba(67,233,123,0.3)', borderRadius: 14, padding: '12px 16px', backdropFilter: 'blur(8px)', display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: '1.2rem' }}>📈</span>
                <div><div style={{ fontWeight: 700, color: '#43e97b', fontSize: '0.9rem' }}>+127%</div><div style={{ color: '#64748b', fontSize: '0.72rem' }}>زيادة المبيعات</div></div>
              </div>
              <div style={{ position: 'absolute', bottom: 30, right: -30, background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.3)', borderRadius: 14, padding: '12px 16px', backdropFilter: 'blur(8px)', display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: '1.2rem' }}>🤖</span>
                <div><div style={{ fontWeight: 700, color: '#a78bfa', fontSize: '0.9rem' }}>AI Active</div><div style={{ color: '#43e97b', fontSize: '0.72rem' }}>● يعمل الآن</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PARTNER LOGOS ========== */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '28px 0', overflow: 'hidden', position: 'relative', background: 'rgba(255,255,255,0.015)' }}>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
        <p style={{ textAlign: 'center', color: '#475569', fontSize: '0.85rem', marginBottom: 20 }}>يثق بنا أكثر من 15,000 تاجر حول العالم</p>
        <div style={{ display: 'flex', animation: 'marquee 20s linear infinite', width: 'max-content', gap: 60 }}>
          {['Shopify', 'Amazon', 'WooCommerce', 'Salla', 'Zid', 'Stripe', 'PayPal', 'Aramex', 'Shopify', 'Amazon', 'WooCommerce', 'Salla', 'Zid', 'Stripe', 'PayPal', 'Aramex'].map((p, i) => (
            <span key={i} style={{ color: '#334155', fontWeight: 700, fontSize: '1rem', whiteSpace: 'nowrap' }}>{p}</span>
          ))}
        </div>
      </div>

      {/* ========== FEATURES ========== */}
      <section id="features" className="section">
        <div className="cc-container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <span className="cc-badge" style={{ marginBottom: 20, display: 'inline-flex' }}>⚡ المميزات</span>
            <h2 style={{ fontSize: '2.6rem', fontWeight: 900, marginBottom: 16 }}>كل ما تحتاجه لنجاح متجرك</h2>
            <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: 560, margin: '0 auto' }}>منصة متكاملة تجمع أحدث تقنيات الذكاء الاصطناعي مع أدوات إدارة التجارة الإلكترونية</p>
          </div>
          <div className="grid-3">
            {[
              { icon: '🤖', title: 'وكلاء ذكاء اصطناعي متخصصون', desc: '50+ وكيل ذكي متخصص في كل مجال من مجالات التجارة الإلكترونية، يعملون على مدار الساعة.', color: '#6c63ff' },
              { icon: '📊', title: 'تحليلات متقدمة في الوقت الفعلي', desc: 'لوحات معلومات تفاعلية مع رسوم بيانية متقدمة تعطيك رؤية شاملة وتوقعات المبيعات.', color: '#43e97b' },
              { icon: '🔗', title: 'تكامل مع 100+ منصة', desc: 'تكامل سلس مع Shopify وWooCommerce وSalla وZid وأكثر من 100 منصة إلكترونية.', color: '#38bdf8' },
              { icon: '💬', title: 'خدمة عملاء ذكية 24/7', desc: 'وكيل دعم يرد على استفسارات العملاء فوراً عبر WhatsApp وTelegram والموقع.', color: '#f472b6' },
              { icon: '💰', title: 'تسعير ديناميكي ذكي', desc: 'تحسين الأسعار تلقائياً بناءً على المنافسين والطلب والموسمية لزيادة هامش الربح.', color: '#fbbf24' },
              { icon: '🔒', title: 'أمان وحماية متقدمة', desc: 'تشفير SSL/TLS، حماية من الاحتيال، نسخ احتياطي تلقائي، وامتثال PCI DSS.', color: '#a78bfa' },
            ].map(({ icon, title, desc, color }) => (
              <div key={title} className="cc-card" style={{ padding: 28 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: 18 }}>{icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 10, color: '#e2e8f0' }}>{title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.7, fontSize: '0.9rem', margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AI AGENTS SHOWCASE ========== */}
      <section id="agents" className="section" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <div className="cc-container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <span className="cc-badge" style={{ marginBottom: 20, display: 'inline-flex' }}>🤖 وكلاء الذكاء الاصطناعي</span>
            <h2 style={{ fontSize: '2.6rem', fontWeight: 900, marginBottom: 16 }}>فريق ذكي يعمل لصالحك</h2>
            <p style={{ color: '#64748b', fontSize: '1.05rem' }}>كل وكيل متخصص ويتعاون مع الآخرين لتحقيق أفضل النتائج لمتجرك</p>
          </div>
          <div className="agents-layout" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 32, alignItems: 'start' }}>
            {/* Tabs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {Object.entries(agents).map(([key, ag]) => (
                <div key={key} className={`agent-tab ${activeAgent === key ? 'active' : ''}`} onClick={() => setActiveAgent(key)}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${ag.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>{ag.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: activeAgent === key ? '#e2e8f0' : '#94a3b8', fontSize: '0.95rem' }}>{ag.title}</div>
                    <div style={{ color: '#475569', fontSize: '0.78rem', marginTop: 2 }}>{ag.desc.substring(0, 45)}...</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Preview */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${cur.color}44`, borderRadius: 24, padding: 28, transition: 'all 0.3s' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `${cur.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>{cur.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'white' }}>{cur.title}</div>
                    <div style={{ color: '#43e97b', fontSize: '0.8rem' }}>● نشط الآن</div>
                  </div>
                </div>
                <span style={{ background: `${cur.color}22`, color: cur.color, fontSize: '0.78rem', fontWeight: 700, padding: '4px 14px', borderRadius: 20 }}>AI Powered</span>
              </div>
              {/* Chat */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
                {cur.messages.map((msg, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: i % 2 === 1 ? 'row-reverse' : 'row' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: i % 2 === 1 ? 'linear-gradient(135deg,#6c63ff,#a855f7)' : `${cur.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}>{i % 2 === 1 ? '👤' : '🤖'}</div>
                    <div className={`chat-bubble ${i % 2 === 1 ? 'user' : ''}`}>{msg}</div>
                  </div>
                ))}
              </div>
              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                {cur.stats.map(({ label, value }) => (
                  <div key={label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '14px 12px', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: cur.color }}>{value}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="section" style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.08), rgba(56,249,215,0.04))' }}>
        <div className="cc-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, textAlign: 'center' }}>
            {[{ target: 15000, suffix: '+', label: 'متجر نشط' }, { target: 500, suffix: 'M+', label: 'ريال إيرادات' }, { target: 50, suffix: '+', label: 'وكيل ذكي' }, { target: 99, suffix: '.9%', label: 'وقت التشغيل' }].map(({ target, suffix, label }) => (
              <div key={label}>
                <div style={{ fontSize: '3rem', fontWeight: 900, background: 'linear-gradient(135deg, #a78bfa, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 8 }}>
                  <Counter target={target} suffix={suffix} />
                </div>
                <div style={{ color: '#64748b' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PRICING ========== */}
      <section id="pricing" className="section">
        <div className="cc-container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="cc-badge" style={{ marginBottom: 20, display: 'inline-flex' }}>💰 الأسعار</span>
            <h2 style={{ fontSize: '2.6rem', fontWeight: 900, marginBottom: 16 }}>خطط مرنة لكل الأحجام</h2>
            <p style={{ color: '#64748b' }}>اختر الخطة المناسبة مع إمكانية الترقية في أي وقت</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28, background: 'rgba(255,255,255,0.05)', borderRadius: 50, padding: 4, width: 'max-content', margin: '28px auto 0' }}>
              {['monthly', 'yearly'].map(c => (
                <button key={c} onClick={() => setBillingCycle(c)} style={{ padding: '10px 28px', borderRadius: 50, border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.2s', background: billingCycle === c ? 'linear-gradient(135deg,#6c63ff,#a855f7)' : 'transparent', color: billingCycle === c ? 'white' : '#64748b' }}>
                  {c === 'monthly' ? 'شهري' : 'سنوي'} {c === 'yearly' && <span style={{ background: '#43e97b', color: '#04060d', fontSize: '0.7rem', padding: '1px 7px', borderRadius: 10, marginRight: 4 }}>وفر 20%</span>}
                </button>
              ))}
            </div>
          </div>
          <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {[
              { name: 'المبتدئ', price: billingCycle === 'monthly' ? 199 : 159, desc: 'مثالي للمتاجر الصغيرة', featured: false, features: ['حتى 500 منتج', '5 وكلاء ذكاء اصطناعي', 'تكامل مع منصة واحدة', 'تقارير أساسية', 'دعم عبر البريد الإلكتروني'], cta: 'ابدأ الآن', href: '#' },
              { name: 'الاحترافي', price: billingCycle === 'monthly' ? 599 : 479, desc: 'للمتاجر المتوسطة ذات النمو السريع', featured: true, features: ['منتجات غير محدودة', '20 وكيل ذكاء اصطناعي', 'تكامل مع 10 منصات', 'تقارير متقدمة', 'دعم 24/7 عبر الدردشة', 'تسعير ديناميكي'], cta: 'ابدأ الآن', href: '#' },
              { name: 'المؤسسي', price: billingCycle === 'monthly' ? 1499 : 1199, desc: 'للمؤسسات الكبيرة', featured: false, features: ['كل شيء في الاحترافي', '50+ وكيل ذكاء اصطناعي', 'تكامل مع جميع المنصات', 'لوحة إدارة مخصصة', 'مدير حساب مخصص', 'API مخصص كامل'], cta: 'تواصل معنا', href: '#' },
            ].map(plan => (
              <div key={plan.name} className="pricing-card" style={plan.featured ? { background: 'linear-gradient(160deg, rgba(108,99,255,0.15), rgba(168,85,247,0.08))', borderColor: 'rgba(108,99,255,0.5)', position: 'relative' } : {}}>
                {plan.featured && <div style={{ position: 'absolute', top: -14, right: 24, background: 'linear-gradient(135deg,#6c63ff,#a855f7)', color: 'white', fontSize: '0.75rem', fontWeight: 700, padding: '5px 18px', borderRadius: 20 }}>الأكثر شيوعاً ⭐</div>}
                <div style={{ fontWeight: 700, color: '#94a3b8', fontSize: '0.9rem', marginBottom: 12 }}>{plan.name}</div>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ fontSize: '0.9rem', color: '#64748b' }}>ر.س </span>
                  <span style={{ fontSize: '3rem', fontWeight: 900, color: 'white' }}>{plan.price}</span>
                  <span style={{ color: '#64748b', fontSize: '0.9rem' }}>/شهر</span>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.88rem', marginBottom: 28, borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: 20 }}>{plan.desc}</p>
                {plan.features.map(f => (
                  <div key={f} className="check-item">
                    <div className="check-circle">✓</div>
                    {f}
                  </div>
                ))}
                <a href={plan.href} style={{ display: 'block', textAlign: 'center', marginTop: 'auto', padding: '14px', borderRadius: 12, fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', cursor: 'pointer', marginTop: 28, ...(plan.featured ? { background: 'linear-gradient(135deg,#6c63ff,#a855f7)', color: 'white', border: 'none', boxShadow: '0 8px 25px rgba(108,99,255,0.35)' } : { background: 'transparent', color: '#a78bfa', border: '1px solid rgba(108,99,255,0.4)' }) }}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: '#475569', fontSize: '0.88rem', marginTop: 32 }}>🛡 جميع الخطط تشمل تجربة مجانية 14 يوم • لا يلزم بطاقة ائتمان • إلغاء في أي وقت</p>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <div className="cc-container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="cc-badge" style={{ marginBottom: 20, display: 'inline-flex' }}>⭐ آراء العملاء</span>
            <h2 style={{ fontSize: '2.6rem', fontWeight: 900, marginBottom: 16 }}>ماذا يقول عملاؤنا</h2>
          </div>
          <div className="grid-3">
            {[
              { name: 'أحمد الشمري', role: 'صاحب متجر إلكتروني — الرياض', text: '"ClawCommerce غيّر طريقة إدارتي لمتجري بالكامل. وكيل المبيعات زاد مبيعاتي بنسبة 45% في أول شهر فقط!"', avatar: 'أ' },
              { name: 'سارة العتيبي', role: 'مديرة متجر أزياء — جدة', text: '"وكيل المخزون الذكي أنقذني من خسائر كبيرة. الآن لا أعاني من نفاد المخزون أو التخزين الزائد."', avatar: 'س' },
              { name: 'خالد الدوسري', role: 'تاجر إلكتروني — الكويت', text: '"أفضل استثمار قمت به لمتجري. وكيل الدعم يرد على عملائي 24/7 وأنا نائم والمبيعات تتدفق!"', avatar: 'خ' },
            ].map(({ name, role, text, avatar }) => (
              <div key={name} className="cc-card" style={{ padding: 28 }}>
                <div style={{ color: '#fbbf24', fontSize: '1.1rem', marginBottom: 16 }}>★★★★★</div>
                <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: '0.93rem', marginBottom: 24 }}>{text}</p>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#6c63ff,#a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.1rem', color: 'white' }}>{avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'white' }}>{name}</div>
                    <div style={{ color: '#475569', fontSize: '0.82rem' }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="section">
        <div className="cc-container">
          <div style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(168,85,247,0.1))', border: '1px solid rgba(108,99,255,0.3)', borderRadius: 32, padding: '72px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="orb" style={{ width: 400, height: 400, background: 'rgba(108,99,255,0.2)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
            <div style={{ position: 'relative' }}>
              <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: 16 }}>جاهز لتحويل متجرك؟</h2>
              <p style={{ color: '#94a3b8', fontSize: '1.1rem', marginBottom: 40 }}>انضم إلى 15,000+ تاجر يستخدمون ClawCommerce لتنمية أعمالهم</p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="#pricing" className="cc-btn-primary" style={{ fontSize: '1.05rem', padding: '16px 40px' }}>🚀 ابدأ تجربتك المجانية</a>
                <Link to="/store" className="cc-btn-outline" style={{ fontSize: '1.05rem', padding: '16px 40px' }}>🛍 تصفح المتجر</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '48px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: '1.3rem', fontWeight: 900, background: 'linear-gradient(90deg,#a78bfa,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 16 }}>🦞 ClawCommerce</div>
        <p style={{ color: '#334155', fontSize: '0.88rem' }}>منصة SaaS ذكية لإدارة المتاجر الإلكترونية بالذكاء الاصطناعي</p>
        <p style={{ color: '#1e293b', fontSize: '0.8rem', marginTop: 24 }}>© 2025 ClawCommerce. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
}
