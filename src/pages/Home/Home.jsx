import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../../components/AnimatedSection/AnimatedSection';
import StatCounter from '../../components/StatCounter/StatCounter';
import './Home.css';

const GEAR_URL = 'https://res.cloudinary.com/dd5qqbptk/image/upload/v1781081343/Gemini_Generated_Image_go9o8kgo9o8kgo9o-Photoroom_vitpnm.png';
const WHATSAPP = 'https://wa.me/919999999999?text=Hello%20Sri%20Krishna%20Industries%2C%20I%20would%20like%20to%20get%20a%20quote.';

const services = [
  {
    id: '01',
    title: 'Precision Drilling',
    desc: 'Multi-axis drilling operations with tight tolerances. From micro-holes to large-diameter bores, we handle every specification your drawings demand.',
    icon: '⬤',
    detail: 'Tolerance: ±0.01mm',
  },
  {
    id: '02',
    title: 'Edge Chamfering',
    desc: 'Clean, consistent chamfers that prepare components for assembly and meet all aesthetic and functional requirements of your specifications.',
    icon: '◤',
    detail: 'Angle accuracy: ±0.5°',
  },
  {
    id: '03',
    title: 'Thread Tapping',
    desc: 'Metric, UNC, UNF and custom thread profiles tapped to standard. Perfect thread engagement on every component, every time.',
    icon: '⊕',
    detail: 'Standards: ISO / DIN / BS',
  },
];

const industries = [
  { name: 'Railway', icon: '🚂' },
  { name: 'Industrial', icon: '🏭' },
  { name: 'Engineering', icon: '⚙️' },
  { name: 'Automotive', icon: '🔩' },
  { name: 'Manufacturing', icon: '🔧' },
  { name: 'Defence', icon: '🛡️' },
];

function Home() {
  const gearBgRef = useRef(null);
  const heroRef = useRef(null);

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (gearBgRef.current) {
        gearBgRef.current.style.transform = `rotate(${y * 0.04}deg) scale(1.1)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="home">
      {/* ─── HERO ─────────────────────────────── */}
      <section className="hero" ref={heroRef}>
        <div className="hero__grid-bg" />

        {/* Background gear */}
        <div className="hero__gear-bg-wrap">
          <img
            src={GEAR_URL}
            alt=""
            className="hero__gear-bg"
            ref={gearBgRef}
            aria-hidden="true"
          />
        </div>

        {/* Scan lines */}
        <div className="hero__scanlines" aria-hidden="true" />

        <div className="container hero__content">
          <div className="hero__eyebrow">
            <span className="label">Est. Precision Machining</span>
            <span className="hero__dot" />
            <span className="label" style={{ color: '#706860' }}>Tamil Nadu, India</span>
          </div>

          <h1 className="hero__headline display-xl">
            <span className="hero__headline-line hero__line-1">Where</span>
            <span className="hero__headline-line hero__line-2 text-accent">Metal</span>
            <span className="hero__headline-line hero__line-3">Meets</span>
            <span className="hero__headline-line hero__line-4">Mastery</span>
          </h1>

          <p className="hero__sub body-lg">
            Sri Krishna Industries — delivering drilling, chamfering, and tapping<br />
            operations to railway, industrial and engineering specifications.
          </p>

          <div className="hero__actions">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hero__cta"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Get a Quote
            </a>
            <Link to="/services" className="btn-outline">
              Our Services
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          {/* Spec tags */}
          <div className="hero__tags">
            {['ISO Compliant', 'Railway Grade', '±0.01mm Tolerance', 'Custom Orders'].map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll">
          <div className="hero__scroll-line" />
          <span className="label" style={{ fontSize: '0.55rem' }}>Scroll</span>
        </div>
      </section>

      {/* ─── STATS ────────────────────────────── */}
      <section className="home-stats section">
        <div className="container">
          <div className="home-stats__grid">
            <AnimatedSection delay={0}>
              <StatCounter end={15} suffix="+" label="Years Experience" sublabel="In precision machining" />
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <StatCounter end={5000} suffix="+" label="Components Machined" sublabel="Monthly output capacity" />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <StatCounter end={99} suffix="%" label="Quality Pass Rate" sublabel="First-time right" />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <StatCounter end={6} label="Industries Served" sublabel="Railway to Defence" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── SERVICES PREVIEW ─────────────────── */}
      <section className="section home-services">
        <div className="container">
          <AnimatedSection className="home-services__header">
            <span className="label">What We Do</span>
            <h2 className="display-md" style={{ marginTop: '0.75rem' }}>
              Three Operations.<br />
              <span className="text-accent">Infinite Precision.</span>
            </h2>
            <p className="body-md text-secondary" style={{ maxWidth: '480px', marginTop: '1rem' }}>
              We specialize in three core machining operations, each executed with obsessive attention to your technical drawings and specifications.
            </p>
          </AnimatedSection>

          <div className="home-services__grid">
            {services.map((s, i) => (
              <AnimatedSection key={s.id} delay={i * 0.12} className="service-card">
                <div className="service-card__id label">{s.id}</div>
                <div className="service-card__title heading-lg">{s.title}</div>
                <p className="service-card__desc body-sm text-secondary">{s.desc}</p>
                <div className="service-card__detail">
                  <span className="label" style={{ color: '#706860', fontSize: '0.6rem' }}>{s.detail}</span>
                </div>
                <div className="service-card__bar" />
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3} className="home-services__cta">
            <Link to="/services" className="btn-outline">
              View All Services
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────── */}
      <section className="section home-process">
        <div className="home-process__bg" />
        <div className="container">
          <AnimatedSection className="home-process__header">
            <span className="label">Our Process</span>
            <h2 className="display-md" style={{ marginTop: '0.75rem' }}>
              Drawing to Done.<br />
              <span className="text-accent">No Guesswork.</span>
            </h2>
          </AnimatedSection>

          <div className="process-steps">
            {[
              { step: 'Receive Drawing', desc: 'Customer provides technical drawing and semi-finished component. We study every dimension, tolerance, and note.' },
              { step: 'Plan Operation', desc: 'We identify the sequence, tooling, and fixturing required to meet your exact specifications safely and repeatably.' },
              { step: 'Machine', desc: 'Drilling, chamfering, or tapping is executed on our precision equipment. Every cut is monitored against the drawing.' },
              { step: 'Inspect & Return', desc: 'Finished components are inspected against specification. Only conforming parts are dispatched back to you.' },
            ].map((p, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="process-step">
                <div className="process-step__num">{String(i + 1).padStart(2, '0')}</div>
                <div className="process-step__title heading-sm">{p.step}</div>
                <p className="process-step__desc body-sm text-secondary">{p.desc}</p>
                {i < 3 && <div className="process-step__arrow" aria-hidden="true" />}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES ───────────────────────── */}
      <section className="section home-industries">
        <div className="container">
          <AnimatedSection className="home-industries__header">
            <span className="label">Where Our Parts Go</span>
            <h2 className="display-md" style={{ marginTop: '0.75rem' }}>
              Industries We<br />
              <span className="text-accent">Power.</span>
            </h2>
          </AnimatedSection>

          <div className="industries-grid">
            {industries.map((ind, i) => (
              <AnimatedSection key={ind.name} delay={i * 0.07} className="industry-chip">
                <span className="industry-chip__icon">{ind.icon}</span>
                <span className="industry-chip__name">{ind.name}</span>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.4}>
            <Link to="/industries" className="btn-outline" style={{ marginTop: '2.5rem', display: 'inline-flex' }}>
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────── */}
      <section className="home-cta-banner">
        <div className="home-cta-banner__bg" />
        <div className="home-cta-banner__gear-wrap" aria-hidden="true">
          <img src={GEAR_URL} alt="" className="home-cta-banner__gear" />
        </div>
        <div className="container home-cta-banner__content">
          <AnimatedSection>
            <span className="label">Ready to Start?</span>
            <h2 className="display-md" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
              Have a Drawing?<br />
              <span className="text-accent">Let's Machine It.</span>
            </h2>
            <p className="body-md text-secondary" style={{ maxWidth: '440px', marginBottom: '2rem' }}>
              Send us your technical drawings on WhatsApp and we'll get back to you with timeline and pricing within the same day.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ fontSize: '0.8rem', padding: '1rem 2.5rem' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}

export default Home;