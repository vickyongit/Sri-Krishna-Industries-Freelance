import React from 'react';
import AnimatedSection from '../../components/AnimatedSection/AnimatedSection';
import './About.css';

const GEAR_URL = 'https://res.cloudinary.com/dd5qqbptk/image/upload/v1781081343/Gemini_Generated_Image_go9o8kgo9o8kgo9o-Photoroom_vitpnm.png';
const WHATSAPP = 'https://wa.me/919999999999?text=Hello%20Sri%20Krishna%20Industries%2C%20I%20would%20like%20to%20learn%20more.';

const values = [
  { title: 'Drawing Fidelity', desc: 'Every dimension on your technical drawing is a commitment. We treat your specifications as law, not suggestions.' },
  { title: 'Zero Defect Mindset', desc: 'We inspect before, during, and after machining. Non-conforming parts never leave our workshop.' },
  { title: 'On-Time Delivery', desc: 'Your assembly line depends on us. We plan capacity honestly and meet every commitment we make.' },
  { title: 'Customer First', desc: 'When you share a drawing, you trust us with your product. That trust drives every decision we make.' },
];

function About() {
  return (
    <div className="about">
      {/* Page Hero */}
      <section className="page-hero about-hero">
        <div className="page-hero__bg grid-bg" />
        <div className="page-hero__gear-wrap">
          <img src={GEAR_URL} alt="" className="page-hero__gear" aria-hidden="true" />
        </div>
        <div className="container page-hero__content">
          <AnimatedSection>
            <span className="label">Who We Are</span>
            <h1 className="display-lg" style={{ marginTop: '1rem' }}>
              Built on<br />
              <span className="text-accent">Precision.</span>
            </h1>
            <p className="body-lg text-secondary" style={{ maxWidth: '540px', marginTop: '1.25rem' }}>
              Sri Krishna Industries is a precision machining workshop operating in Telangana, India. We receive semi-finished components with technical drawings and return them machined to specification.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="section about-story">
        <div className="container">
          <div className="about-story__grid">
            <AnimatedSection className="about-story__text">
              <span className="label">Our Story</span>
              <h2 className="display-md" style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
                From the Workshop<br />
                <span className="text-accent">to the World.</span>
              </h2>
              <p className="body-md text-secondary" style={{ marginBottom: '1.25rem' }}>
                Sri Krishna Industries was founded with a single purpose: to provide precision machining services that manufacturers can depend on. Starting with a focus on drilling operations, we expanded our capabilities over the years to include chamfering and thread tapping.
              </p>
              <p className="body-md text-secondary" style={{ marginBottom: '1.25rem' }}>
                Today, we work with customers across railways, industrial manufacturing, and engineering sectors. We receive your semi-finished components, study your technical drawings carefully, and return fully-machined parts that integrate seamlessly into your assembly process.
              </p>
              <p className="body-md text-secondary">
                We don't manufacture final products — we enable your manufacturing. That distinction is important to us. Our job is to make your job easier.
              </p>
            </AnimatedSection>

            <AnimatedSection className="about-story__visual" delay={0.2}>
              <div className="about-story__gear-display">
                <img src={GEAR_URL} alt="Sri Krishna Industries Gear" className="about-story__gear-img" />
                <div className="about-story__gear-ring" />
                <div className="about-story__specs">
                  <div className="about-story__spec">
                    <span className="about-story__spec-val">±0.01</span>
                    <span className="about-story__spec-unit">mm</span>
                    <span className="about-story__spec-label">Tolerance</span>
                  </div>
                  <div className="about-story__spec">
                    <span className="about-story__spec-val">ISO</span>
                    <span className="about-story__spec-unit" style={{opacity:0}}>x</span>
                    <span className="about-story__spec-label">Compliant</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="about-values__bg" />
        <div className="container">
          <AnimatedSection className="about-values__header">
            <span className="label">What Drives Us</span>
            <h2 className="display-md" style={{ marginTop: '1rem' }}>
              Four Principles.<br />
              <span className="text-accent">No Compromises.</span>
            </h2>
          </AnimatedSection>
          <div className="about-values__grid">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1} className="value-card">
                <div className="value-card__line" />
                <h3 className="value-card__title heading-sm">{v.title}</h3>
                <p className="value-card__desc body-sm text-secondary">{v.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section about-cta">
        <div className="container">
          <AnimatedSection className="about-cta__inner">
            <span className="label">Work With Us</span>
            <h2 className="display-md" style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
              Have a Component<br />
              <span className="text-accent">That Needs Machining?</span>
            </h2>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Send Your Drawing on WhatsApp
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}

export default About;