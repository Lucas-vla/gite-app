import { useState } from 'react'
import { translations, images, brand } from './content.js'
import ReservationForm from './components/ReservationForm.jsx'

// Palette (identique au design d'origine)
const C = {
  cream: '#f4eee3', dark: '#16201e', darker: '#101715', deepest: '#0c110f',
  ink: '#2a2520', orange: '#f97316', rust: '#c2410c', muted: '#8a7e70',
}
const poppins = "'Poppins',sans-serif"

function Img({ src, alt, style }) {
  return <img src={src} alt={alt} loading="lazy" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', ...style }} />
}

export default function App() {
  const [lang, setLang] = useState('fr')
  const t = translations[lang]
  const active = C.dark, dim = '#a89c8c'

  return (
    <div style={{ background: C.cream, color: C.ink, overflowX: 'hidden' }}>

      {/* ============ HERO ============ */}
      <header style={{ position: 'relative', height: '94vh', minHeight: 660, width: '100%', padding: 18, background: C.darker }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 24, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0 }}>
            <Img src={images.hero} alt="Mélèze Lodge" />
          </div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(16,23,21,0.55) 0%,rgba(16,23,21,0.18) 40%,rgba(16,23,21,0.62) 100%)', pointerEvents: 'none' }} />

          {/* nav */}
          <nav className="mz-nav" style={{ position: 'absolute', top: 22, left: 22, right: 22, zIndex: 4, display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', background: 'rgba(244,238,227,0.96)', borderRadius: 18, padding: '14px 26px', boxShadow: '0 18px 50px -30px rgba(16,23,21,0.6)' }}>
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontFamily: poppins, fontWeight: 400, fontSize: 20, letterSpacing: '0.34em', paddingLeft: '0.34em', color: '#16201e' }}>{brand.name}</div>
              <div style={{ fontSize: 8.5, letterSpacing: '0.3em', paddingLeft: '0.3em', textTransform: 'uppercase', color: C.rust, marginTop: 5 }}>{brand.tagline}</div>
            </div>
            <div className="mz-nav-links" style={{ display: 'flex', gap: 30, alignItems: 'center', fontSize: 12.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3a332c' }}>
              <a className="mz-link" href="#chambres" style={{ color: 'inherit', textDecoration: 'none' }}>{t.nav.rooms}</a>
              <a className="mz-link" href="#galerie" style={{ color: 'inherit', textDecoration: 'none' }}>{t.nav.gallery}</a>
              <a className="mz-link" href="#reserver" style={{ color: 'inherit', textDecoration: 'none' }}>{t.nav.book}</a>
            </div>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'flex-end' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: C.muted }}>
                <button onClick={() => setLang('fr')} style={{ background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '0.08em', padding: 2, color: lang === 'fr' ? active : dim }}>FR</button>
                <span style={{ opacity: 0.4 }}>/</span>
                <button onClick={() => setLang('en')} style={{ background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '0.08em', padding: 2, color: lang === 'en' ? active : dim }}>EN</button>
              </div>
              <a className="mz-btn-dark" href="#reserver" style={{ display: 'inline-block', background: '#16201e', color: C.cream, textDecoration: 'none', fontSize: 12, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '11px 22px', borderRadius: 13 }}>{t.nav.reserveBtn}</a>
            </div>
          </nav>

          {/* hero content */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', transform: 'translateY(-46%)', zIndex: 2, textAlign: 'center', padding: '0 24px', color: C.cream }}>
            <div style={{ fontSize: 12, letterSpacing: '0.4em', textTransform: 'uppercase', color: C.cream, opacity: 0.85, marginBottom: 24 }}>{t.hero.overline}</div>
            <h1 style={{ fontFamily: poppins, fontWeight: 200, fontSize: 'clamp(38px,5.6vw,84px)', lineHeight: 1.06, letterSpacing: '0.01em', margin: 0, textWrap: 'balance', maxWidth: '14ch', marginLeft: 'auto', marginRight: 'auto' }}>{t.hero.title1} {t.hero.title2}</h1>
            <p style={{ maxWidth: 520, margin: '26px auto 34px', fontSize: 16, lineHeight: 1.7, color: 'rgba(244,238,227,0.85)', fontWeight: 300 }}>{t.hero.sub}</p>
            <a className="mz-btn-dark" href="#reserver" style={{ display: 'inline-block', background: C.darker, color: C.cream, textDecoration: 'none', fontSize: 13, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '17px 40px', borderRadius: 16 }}>{t.nav.reserveBtn}</a>
          </div>
        </div>
      </header>

      {/* ============ EXPERIENCE ============ */}
      <section className="mz-section" style={{ background: C.cream, color: C.ink, padding: 'clamp(64px,8vw,116px) 48px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div className="mz-intro-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 0.85fr', gap: 'clamp(40px,6vw,90px)', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: C.rust, marginBottom: 20 }}>{t.intro.overline}</div>
              <h2 style={{ fontFamily: poppins, fontWeight: 300, fontSize: 'clamp(28px,3.4vw,46px)', lineHeight: 1.14, margin: '0 0 22px', letterSpacing: '0.01em' }}>{t.intro.title}</h2>
              <p style={{ fontSize: 16, lineHeight: 1.85, color: '#5e544a', fontWeight: 300, margin: '0 0 40px', maxWidth: 480 }}>{t.intro.body1}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
                {[['❄', t.intro.f1t, t.intro.f1s], ['✦', t.intro.f2t, t.intro.f2s], ['⛰', t.intro.f3t, t.intro.f3s]].map(([icon, title, sub]) => (
                  <div key={title} style={{ background: '#fff', borderRadius: 18, padding: '24px 20px' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 13, background: C.dark, color: C.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 16 }}>{icon}</div>
                    <div style={{ fontFamily: poppins, fontWeight: 500, fontSize: 15, marginBottom: 5 }}>{title}</div>
                    <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.5 }}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mz-intro-images" style={{ position: 'relative', height: 480 }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '74%', height: 340, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 60px -38px rgba(16,23,21,0.55)' }}>
                <Img src={images.intro1} alt="" />
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, width: '62%', height: 260, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 60px -38px rgba(16,23,21,0.55)' }}>
                <Img src={images.intro2} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ROOMS ============ */}
      <section id="chambres" className="mz-section" style={{ background: C.dark, color: C.cream, padding: 'clamp(70px,9vw,128px) 48px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(44px,5vw,72px)' }}>
            <div style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: C.orange, marginBottom: 18 }}>{t.rooms.overline}</div>
            <h2 style={{ fontFamily: poppins, fontWeight: 300, fontSize: 'clamp(30px,3.6vw,50px)', lineHeight: 1.12, margin: 0, letterSpacing: '0.01em' }}>{t.rooms.title}</h2>
          </div>
          <div className="mz-rooms-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 26 }}>
            {[
              { img: images.room1, ...t.rooms.r1 },
              { img: images.room2, ...t.rooms.r2 },
              { img: images.room3, ...t.rooms.r3 },
            ].map((r) => (
              <div key={r.name} style={{ background: '#1d2a27', borderRadius: 20, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ width: '100%', height: 260 }}>
                  <Img src={r.img} alt={r.name} />
                </div>
                <div style={{ padding: '26px 26px 30px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(244,238,227,0.5)', marginBottom: 12 }}>{r.meta}</div>
                  <h3 style={{ fontFamily: poppins, fontWeight: 400, fontSize: 23, margin: '0 0 12px', letterSpacing: '0.01em' }}>{r.name}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.7, color: 'rgba(244,238,227,0.68)', fontWeight: 300, margin: '0 0 22px', flex: 1 }}>{r.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(244,238,227,0.12)', paddingTop: 18 }}>
                    <span style={{ fontFamily: poppins, fontWeight: 300, fontSize: 18, color: C.orange }}>{r.price}</span>
                    <a className="mz-discover" href="#reserver" style={{ fontSize: 11.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.cream, textDecoration: 'none', borderBottom: '1px solid rgba(244,238,227,0.4)', paddingBottom: 3 }}>{t.rooms.discover}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section id="galerie" className="mz-section" style={{ background: C.cream, color: C.ink, padding: 'clamp(70px,9vw,128px) 48px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(40px,5vw,64px)' }}>
            <div style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: C.rust, marginBottom: 18 }}>{t.gallery.overline}</div>
            <h2 style={{ fontFamily: poppins, fontWeight: 300, fontSize: 'clamp(30px,3.6vw,50px)', lineHeight: 1.12, margin: '0 0 16px', letterSpacing: '0.01em' }}>{t.gallery.title}</h2>
            <p style={{ maxWidth: 460, margin: '0 auto', fontSize: 15, lineHeight: 1.7, color: C.muted, fontWeight: 300 }}>{t.gallery.sub}</p>
          </div>
          <div className="mz-gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18, alignItems: 'start' }}>
            {[
              { img: images.gallery1, mt: 0 },
              { img: images.gallery2, mt: 40 },
              { img: images.gallery3, mt: 0 },
              { img: images.gallery4, mt: 40 },
            ].map((g, i) => (
              <div key={i} style={{ height: 300, marginTop: g.mt, borderRadius: 16, overflow: 'hidden' }}>
                <Img src={g.img} alt={`Galerie ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ RESERVATION ============ */}
      <section id="reserver" className="mz-section" style={{ background: C.dark, color: C.cream, padding: 'clamp(70px,9vw,128px) 48px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: C.orange, marginBottom: 18 }}>{t.book.overline}</div>
          <h2 style={{ fontFamily: poppins, fontWeight: 300, fontSize: 'clamp(30px,3.6vw,50px)', lineHeight: 1.12, margin: '0 0 16px', letterSpacing: '0.01em' }}>{t.book.title}</h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: 'rgba(244,238,227,0.72)', fontWeight: 300, margin: '0 auto 40px', maxWidth: 480 }}>{t.book.sub}</p>

          <div style={{ background: '#fff', borderRadius: 22, padding: 'clamp(28px,3.4vw,46px)', textAlign: 'left', boxShadow: '0 40px 90px -50px rgba(0,0,0,0.7)' }}>
            <ReservationForm t={t} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 38, flexWrap: 'wrap', marginTop: 32, fontSize: 14, color: 'rgba(244,238,227,0.7)' }}>
            <span>{t.util.tel}</span>
            <span>{t.util.email}</span>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="mz-section" style={{ background: C.deepest, color: 'rgba(244,238,227,0.7)', padding: 'clamp(56px,7vw,90px) 48px 38px' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div className="mz-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40, paddingBottom: 48, borderBottom: '1px solid rgba(244,238,227,0.12)' }}>
            <div>
              <div style={{ fontFamily: poppins, fontWeight: 300, fontSize: 24, letterSpacing: '0.4em', paddingLeft: '0.4em', color: C.cream }}>{brand.name}</div>
              <div style={{ fontSize: 9.5, letterSpacing: '0.34em', paddingLeft: '0.34em', textTransform: 'uppercase', color: C.orange, marginTop: 8 }}>{brand.tagline}</div>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: 'rgba(244,238,227,0.55)', margin: '22px 0 0', maxWidth: 260, fontWeight: 300 }}>{t.footer.blurb}</p>
            </div>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.cream, marginBottom: 18 }}>{t.footer.exploreT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
                <a className="mz-link-light" href="#chambres" style={{ color: 'rgba(244,238,227,0.62)', textDecoration: 'none' }}>{t.nav.rooms}</a>
                <a className="mz-link-light" href="#galerie" style={{ color: 'rgba(244,238,227,0.62)', textDecoration: 'none' }}>{t.nav.gallery}</a>
                <a className="mz-link-light" href="#reserver" style={{ color: 'rgba(244,238,227,0.62)', textDecoration: 'none' }}>{t.nav.book}</a>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.cream, marginBottom: 18 }}>{t.footer.contactT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, color: 'rgba(244,238,227,0.62)' }}>
                <span>{t.util.tel}</span>
                <span>{t.util.email}</span>
                <span>{t.util.address}</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.cream, marginBottom: 18 }}>{t.footer.hoursT}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, color: 'rgba(244,238,227,0.62)' }}>
                <span>{t.footer.h1}</span>
                <span>{t.footer.h2}</span>
              </div>
            </div>
          </div>
          <div className="mz-footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, paddingTop: 26, fontSize: 12.5, color: 'rgba(244,238,227,0.42)' }}>
            <span>© {brand.year} Mélèze Lodge &amp; Spa. {t.footer.rights}</span>
            <span style={{ letterSpacing: '0.12em' }}>{t.footer.made}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
