import React, { useState, useEffect, useRef } from 'react';

/* ── palette & tokens ── */
const T = {
  bg:       '#F5F0EB',
  cream:    '#EDE7DF',
  dark:     '#1A1714',
  coffee:   '#3C2A1E',
  espresso: '#2B1D14',
  gold:     '#C6A96C',
  goldLt:   '#D4BE8A',
  sage:     '#7A8B6F',
  stone:    '#9A948C',
  warm:     '#B8A99A',
};

const font = {
  display: "'Playfair Display', Georgia, serif",
  body:    "'DM Sans', 'Helvetica Neue', sans-serif",
  mono:    "'JetBrains Mono', monospace",
};

/* ── data ── */
const categories = ['All', 'Signature', 'Mains', 'Breakfast', 'Pastries'];
const menuData = [
  { id: 1, name: 'Sea Salt Crème Latte', category: 'Signature', price: '160 / 170', desc: 'Signature salty cream cap over premium single-origin espresso.', tag: 'Best Seller' },
  { id: 2, name: 'Spanish Latte', category: 'Signature', price: '140 / 150', desc: 'A velvety collision of condensed milk and bold, dark-roasted coffee.' },
  { id: 3, name: 'Honey Garlic Chicken', category: 'Mains', price: '255', desc: 'Crispy chicken glazed in our house-made honey garlic reduction.' },
  { id: 4, name: 'Tapa Special', category: 'Breakfast', price: '235', desc: 'Traditional cured beef tapa with garlic rice, egg & atchara.' },
  { id: 5, name: 'Biscoff Cream Croffle', category: 'Pastries', price: '175', desc: 'Buttery croffle layered with Biscoff spread and cream.' },
  { id: 6, name: 'Matcha Latte', category: 'Signature', price: '160 / 170', desc: 'Ceremonial-grade matcha whisked with steamed milk.' },
  { id: 7, name: 'Longganisa Plate', category: 'Breakfast', price: '225', desc: 'Sweet pork longganisa served with vinegar dip and garlic rice.' },
  { id: 8, name: 'Basque Cheesecake', category: 'Pastries', price: '195', desc: 'Rich, torched Basque-style cheesecake. Made fresh daily.' },
];

/* ── helpers ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

const FadeIn = ({ children, delay = 0, className = '', style = {} }) => {
  const [ref, vis] = useInView(0.12);
  return (
    <div ref={ref} className={className} style={{
      ...style,
      opacity: vis ? 1 : 0,
      transform: vis ? 'translateY(0)' : 'translateY(36px)',
      transition: `opacity 0.9s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.9s cubic-bezier(.22,1,.36,1) ${delay}s`,
    }}>
      {children}
    </div>
  );
};

const GalleryCard = ({ src, alt, height = 340 }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      style={{
        height, borderRadius: 16, overflow: 'hidden',
        boxShadow: `0 20px 60px ${T.coffee}15`,
        position: 'relative',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={src} alt={alt} style={{
        width: '100%', height: '100%', objectFit: 'cover',
        transform: hover ? 'scale(1.06)' : 'scale(1)',
        transition: 'transform 1.2s cubic-bezier(.22,1,.36,1)',
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '32px 20px 16px',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.5))',
        opacity: hover ? 1 : 0,
        transition: 'opacity 0.5s ease',
      }}>
        <span style={{ fontFamily: font.mono, fontSize: 10, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          {alt}
        </span>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   APP
   ══════════════════════════════════════════════════════════ */
const App = () => {
  const [tab, setTab] = useState('All');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const filtered = menuData.filter(i => tab === 'All' || i.category === tab);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet" />

      <style>{`
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        body { background: ${T.bg}; color: ${T.dark}; font-family: ${font.body}; -webkit-font-smoothing: antialiased; }
        ::selection { background: ${T.gold}; color: #fff; }
        a { text-decoration: none; color: inherit; }

        @keyframes grain {
          0%, 100% { transform: translate(0,0); }
          10% { transform: translate(-2%,-3%); }
          30% { transform: translate(3%,2%); }
          50% { transform: translate(-1%,4%); }
          70% { transform: translate(2%,-2%); }
          90% { transform: translate(-3%,1%); }
        }
        .grain::after {
          content: '';
          position: fixed; inset: -50%; z-index: 9999;
          pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          opacity: 0.028;
          animation: grain 6s steps(8) infinite;
        }

        @keyframes hero-drift {
          0%   { transform: scale(1.08) translate(0, 0); }
          100% { transform: scale(1.12) translate(-1%, -1%); }
        }

        .menu-item { position: relative; }
        .menu-item::after {
          content: '';
          position: absolute; bottom: 0; left: 0; width: 0; height: 1.5px;
          background: ${T.gold};
          transition: width 0.5s cubic-bezier(.22,1,.36,1);
        }
        .menu-item:hover::after { width: 100%; }

        .nav-link { position: relative; }
        .nav-link::after {
          content: '';
          position: absolute; bottom: -2px; left: 0; width: 0; height: 1px;
          background: currentColor;
          transition: width 0.4s cubic-bezier(.22,1,.36,1);
        }
        .nav-link:hover::after { width: 100%; }

        .btn-reserve {
          display: inline-flex; align-items: center; justify-content: center;
          background: ${T.espresso}; color: #fff; border: none;
          padding: 12px 32px;
          font-family: ${font.body}; font-size: 10px; font-weight: 700;
          letter-spacing: 0.25em; text-transform: uppercase;
          border-radius: 40px; cursor: pointer;
          transition: all 0.4s ease;
        }
        .btn-reserve:hover {
          background: ${T.gold}; transform: translateY(-1px);
          box-shadow: 0 8px 30px rgba(198,169,108,0.25);
        }

        .cat-btn {
          background: none; border: none; cursor: pointer;
          font-family: ${font.body}; font-size: 10px; font-weight: 700;
          letter-spacing: 0.22em; text-transform: uppercase;
          padding: 8px 0; color: ${T.stone};
          border-bottom: 2px solid transparent;
          transition: all 0.4s ease;
        }
        .cat-btn.active { color: ${T.coffee}; border-bottom-color: ${T.gold}; }
        .cat-btn:hover { color: ${T.coffee}; }

        .tag-pill {
          display: inline-block;
          background: ${T.gold}18; color: ${T.gold};
          font-size: 9px; font-weight: 700;
          letter-spacing: 0.15em; text-transform: uppercase;
          padding: 3px 10px; border-radius: 20px;
          border: 1px solid ${T.gold}40;
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .gallery-grid { grid-template-columns: 1fr !important; }
          .gallery-col { display: contents !important; }
          .contact-card { flex-direction: column !important; gap: 20px !important; padding: 28px 24px !important; }
          .footer-inner { flex-direction: column !important; }
          .hero-heading { font-size: 48px !important; }
          .menu-grid { grid-template-columns: 1fr !important; }
          .story-strip { gap: 20px !important; }
        }
      `}</style>

      <div className="grain" style={{ minHeight: '100vh' }}>

        {/* ─── NAV ─── */}
        <nav style={{
          position: 'fixed', width: '100%', zIndex: 100,
          padding: scrolled ? '16px 32px' : '28px 32px',
          background: scrolled ? 'rgba(245,240,235,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
          borderBottom: scrolled ? `1px solid ${T.warm}40` : '1px solid transparent',
          transition: 'all 0.6s cubic-bezier(.22,1,.36,1)',
        }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                border: `1.5px solid ${T.gold}`,
                overflow: 'hidden',
                boxShadow: `0 2px 12px ${T.gold}30`,
              }}>
                <img src="/resources/logo-acacia.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Acacia" />
              </div>
              <span style={{
                fontFamily: font.display, fontSize: 20, letterSpacing: '0.18em', fontWeight: 400,
                color: scrolled ? T.dark : '#fff',
                transition: 'color 0.5s ease',
              }}>ACACIA</span>
            </div>

            <div className="desktop-nav" style={{ display: 'flex', gap: 48, alignItems: 'center' }}>
              {['Home', 'Gallery', 'Menu', 'Location'].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase',
                  color: scrolled ? T.coffee : 'rgba(255,255,255,0.85)',
                  transition: 'color 0.4s ease',
                }}>{l}</a>
              ))}
              <button className="btn-reserve">Reserve a Table</button>
            </div>
          </div>
        </nav>

        {/* ─── HERO ─── */}
        <section id="home" style={{
          position: 'relative', height: '100vh', display: 'flex', alignItems: 'flex-end',
          overflow: 'hidden', background: T.espresso,
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            animation: 'hero-drift 25s ease-in-out infinite alternate',
          }}>
            <img src="/interior-design/acacia.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} alt="" />
          </div>
          <div style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(180deg, ${T.espresso}00 0%, ${T.espresso}80 50%, ${T.espresso}E6 85%, ${T.espresso} 100%)`,
          }} />

          <div style={{ position: 'relative', zIndex: 2, padding: '0 48px 96px', maxWidth: 1400, width: '100%', margin: '0 auto' }}>
            <FadeIn>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 12,
                padding: '8px 20px', borderRadius: 40,
                border: '1px solid rgba(255,255,255,0.15)',
                backdropFilter: 'blur(12px)',
                background: 'rgba(255,255,255,0.05)',
                marginBottom: 32,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: T.sage }} />
                <span style={{ fontFamily: font.mono, fontSize: 10, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  Batangas City · Est. 2024
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <h1 className="hero-heading" style={{
                fontFamily: font.display, fontSize: 'clamp(52px, 8vw, 110px)', fontWeight: 400,
                color: '#fff', lineHeight: 0.92, letterSpacing: '-0.02em', maxWidth: 900,
              }}>
                Where nature<br />
                <em style={{ color: T.goldLt }}>finds its cup.</em>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p style={{
                fontFamily: font.body, fontSize: 15, color: 'rgba(255,255,255,0.5)',
                maxWidth: 440, lineHeight: 1.9, fontWeight: 300, marginTop: 28, letterSpacing: '0.02em',
              }}>
                A sanctuary built for slow mornings and quiet afternoons. Discover a menu inspired by the garden and crafted with precision.
              </p>
            </FadeIn>

            <FadeIn delay={0.45}>
              <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap' }}>
                <a href="#menu" className="btn-reserve" style={{ padding: '14px 36px', fontSize: 11 }}>
                  Explore Menu
                </a>
                <a href="#gallery" style={{
                  padding: '14px 36px', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em',
                  textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)',
                  border: '1px solid rgba(255,255,255,0.15)', borderRadius: 40,
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  transition: 'all 0.4s ease', fontFamily: font.body,
                }}>
                  The Space ↓
                </a>
              </div>
            </FadeIn>
          </div>

          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
            background: `linear-gradient(90deg, transparent, ${T.gold}60, transparent)`,
          }} />
        </section>

        {/* ─── STORY STRIP ─── */}
        <section style={{ background: T.cream, padding: '64px 48px' }}>
          <FadeIn>
            <div className="story-strip" style={{
              maxWidth: 1400, margin: '0 auto',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 32,
            }}>
              {[
                { num: '01', label: 'Single-Origin Beans' },
                { num: '02', label: 'Garden-Side Dining' },
                { num: '03', label: 'Daily Fresh Pastries' },
                { num: '04', label: 'Batangas Homegrown' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 14, flex: '1 1 200px' }}>
                  <span style={{ fontFamily: font.mono, fontSize: 11, color: T.gold, letterSpacing: '0.1em' }}>{item.num}</span>
                  <span style={{ fontFamily: font.display, fontSize: 17, fontWeight: 400, letterSpacing: '0.01em' }}>{item.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* ─── GALLERY (masonry with all 4 interior images) ─── */}
        <section id="gallery" style={{ padding: '120px 48px', maxWidth: 1400, margin: '0 auto' }}>
          <FadeIn>
            <div style={{ marginBottom: 56 }}>
              <span style={{ fontFamily: font.mono, fontSize: 10, color: T.gold, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
                The Space
              </span>
              <h2 style={{ fontFamily: font.display, fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 400, lineHeight: 1.1, marginTop: 12, letterSpacing: '-0.01em' }}>
                Designed for connection.
              </h2>
              <p style={{ fontSize: 14, color: T.stone, lineHeight: 1.9, fontWeight: 300, marginTop: 16, maxWidth: 520 }}>
                From the rustic charm of our indoor seating to the fresh air of our garden tables, every corner of Acacia is an invitation to stay a little longer.
              </p>
            </div>
          </FadeIn>

          <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, alignItems: 'start' }}>
            <div className="gallery-col" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <FadeIn delay={0.05}>
                <GalleryCard src="/interior-design/outdoor.jpg" alt="Garden Terrace" height={480} />
              </FadeIn>
              <FadeIn delay={0.2}>
                <GalleryCard src="/interior-design/tablesa.jpg" alt="Dining Details" height={300} />
              </FadeIn>
            </div>
            <div className="gallery-col" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <FadeIn delay={0.1}>
                <GalleryCard src="/interior-design/indoor.jpg" alt="Indoor Ambiance" height={300} />
              </FadeIn>
              <FadeIn delay={0.25}>
                <GalleryCard src="/interior-design/tables.jpg" alt="Table Settings" height={480} />
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ─── MENU ─── */}
        <section id="menu" style={{ padding: '120px 0', background: '#fff' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 48px' }}>
            <FadeIn>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 72 }}>
                <div>
                  <span style={{ fontFamily: font.mono, fontSize: 10, color: T.gold, letterSpacing: '0.3em', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>
                    Our Offerings
                  </span>
                  <h2 style={{ fontFamily: font.display, fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em' }}>
                    Current Selection
                  </h2>
                </div>
                <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                  {categories.map(c => (
                    <button key={c} className={`cat-btn ${tab === c ? 'active' : ''}`} onClick={() => setTab(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </FadeIn>

            <div className="menu-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: '0 64px' }}>
              {filtered.map((item, i) => (
                <FadeIn key={item.id} delay={i * 0.06}>
                  <div className="menu-item" style={{
                    padding: '28px 0', borderBottom: `1px solid ${T.cream}`,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16,
                    cursor: 'default',
                  }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <h4 style={{ fontFamily: font.display, fontSize: 20, fontWeight: 400 }}>{item.name}</h4>
                        {item.tag && <span className="tag-pill">{item.tag}</span>}
                      </div>
                      <p style={{ fontSize: 12.5, color: T.stone, lineHeight: 1.7, fontWeight: 300, marginTop: 6, maxWidth: 320 }}>{item.desc}</p>
                    </div>
                    <span style={{ fontFamily: font.mono, fontSize: 14, color: T.coffee, fontWeight: 400, whiteSpace: 'nowrap', paddingTop: 2 }}>
                      ₱{item.price}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ─── LOCATION / CTA ─── */}
        <section id="location" style={{
          padding: '120px 48px',
          background: `linear-gradient(135deg, ${T.cream} 0%, ${T.bg} 100%)`,
          textAlign: 'center',
        }}>
          <FadeIn>
            <span style={{ fontFamily: font.mono, fontSize: 10, color: T.gold, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              Visit Us
            </span>
            <h2 style={{ fontFamily: font.display, fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 400, marginTop: 16, letterSpacing: '-0.01em' }}>
              We'd love to see you.
            </h2>
            <p style={{ fontSize: 14, color: T.stone, maxWidth: 460, margin: '20px auto 0', lineHeight: 1.8, fontWeight: 300 }}>
              Open daily from 8 AM to 10 PM. Walk-ins welcome — reservations recommended for weekends and holidays.
            </p>
            <div className="contact-card" style={{
              display: 'inline-flex', gap: 40, marginTop: 40, padding: '28px 48px',
              background: '#fff', borderRadius: 20,
              boxShadow: `0 12px 48px ${T.coffee}0C`,
            }}>
              {[
                { label: 'Address', value: 'Diamond st, Batangas City, 4200 Batangas' },
                { label: 'Phone', value: '+63 912 345 6789' },
                { label: 'Email', value: 'hello@acaciacafe.com' },
              ].map((c, i) => (
                <div key={i} style={{ textAlign: 'left' }}>
                  <div style={{ fontFamily: font.mono, fontSize: 9, color: T.gold, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 6 }}>{c.label}</div>
                  <div style={{ fontSize: 13.5, color: T.coffee, fontWeight: 500 }}>{c.value}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* ─── FOOTER ─── */}
        <footer style={{ background: T.espresso, color: T.warm, padding: '80px 48px' }}>
          <div className="footer-inner" style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 48 }}>
            <div style={{ maxWidth: 360 }}>
              <h3 style={{ fontFamily: font.display, fontSize: 28, color: '#fff', letterSpacing: '0.12em', fontWeight: 400 }}>ACACIA</h3>
              <p style={{ fontSize: 13, color: `${T.warm}99`, lineHeight: 1.9, marginTop: 16, fontWeight: 300 }}>
                Blending the art of specialty coffee with the tranquility of the garden. Your daily escape in Batangas City.
              </p>
              <div style={{ width: 48, height: 1, background: T.gold, marginTop: 24, opacity: 0.4 }} />
            </div>

            <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
              <div>
                <h5 style={{ fontFamily: font.mono, fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: T.gold, marginBottom: 20 }}>Navigate</h5>
                {['Home', 'Gallery', 'Menu', 'Location'].map(l => (
                  <a key={l} href={`#${l.toLowerCase()}`} style={{ display: 'block', fontSize: 13, color: `${T.warm}88`, marginBottom: 12, transition: 'color 0.3s' }}
                    onMouseOver={e => e.target.style.color = '#fff'}
                    onMouseOut={e => e.target.style.color = `${T.warm}88`}
                  >{l}</a>
                ))}
              </div>
              <div>
                <h5 style={{ fontFamily: font.mono, fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: T.gold, marginBottom: 20 }}>Social</h5>
                {['Instagram', 'Facebook', 'TikTok'].map(s => (
                  <a key={s} href="#" style={{ display: 'block', fontSize: 13, color: `${T.warm}88`, marginBottom: 12, transition: 'color 0.3s' }}
                    onMouseOver={e => e.target.style.color = '#fff'}
                    onMouseOut={e => e.target.style.color = `${T.warm}88`}
                  >{s}</a>
                ))}
              </div>
            </div>
          </div>

          <div style={{ maxWidth: 1400, margin: '48px auto 0', paddingTop: 32, borderTop: `1px solid ${T.warm}15`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontFamily: font.mono, fontSize: 10, color: `${T.warm}44`, letterSpacing: '0.1em' }}>
              © 2024 — Acacia Café. All rights reserved.
            </span>
            <span style={{ fontFamily: font.mono, fontSize: 10, color: `${T.warm}44`, letterSpacing: '0.1em' }}>
              Crafted with care in Batangas.
            </span>
          </div>
        </footer>

      </div>
    </>
  );
};

export default App;