import React, { useState } from 'react';
import AnimatedSection from '../../components/AnimatedSection/AnimatedSection';
import './Services.css';

const WHATSAPP = 'https://wa.me/919999999999?text=Hello%20Sri%20Krishna%20Industries%2C%20I%20need%20a%20quote%20for%20machining%20services.';

const services = [
  {
    id: 'drilling',
    title: 'Precision Drilling',
    tagline: 'Every hole, exactly where it needs to be.',
    desc: 'We perform drilling operations on semi-finished components according to your technical drawings. From small pilot holes to large diameter bores, we use calibrated equipment to hit your specified positions, depths, and diameters consistently.',
    specs: [
      { label: 'Diameter Range', value: '1mm – 50mm' },
      { label: 'Positional Accuracy', value: '±0.02mm' },
      { label: 'Depth Tolerance', value: '±0.1mm' },
      { label: 'Surface Finish', value: 'Ra 1.6 – 3.2' },
    ],
    capabilities: [
      'Through holes and blind holes',
      'Multiple hole patterns from drawings',
      'Countersunk and counterbored holes',
      'Reamed holes for precision fit',
      'Stepped hole profiles',
    ],
    accent: '#D4982A',
  },
  {
    id: 'chamfering',
    title: 'Edge Chamfering',
    tagline: 'Clean edges. Safe assemblies. No rework.',
    desc: 'Chamfering removes sharp edges from drilled or machined features, preparing components for assembly, improving safety, and meeting drawing callouts. We apply chamfers to holes, edges, and corners at specified angles and depths.',
    specs: [
      { label: 'Angle Accuracy', value: '±0.5°' },
      { label: 'Depth Accuracy', value: '±0.05mm' },
      { label: 'Standard Angles', value: '30°, 45°, 60°' },
      { label: 'Custom Angles', value: 'Per drawing' },
    ],
    capabilities: [
      'Internal and external chamfers',
      'Hole lead-in chamfers',
      'Edge break per drawing callout',
      'Multi-angle profiles',
      'Deburring combined operations',
    ],
    accent: '#D4982A',
  },
  {
    id: 'tapping',
    title: 'Thread Tapping',
    desc: 'Thread tapping creates internal screw threads in drilled holes, enabling fastener assembly. We tap to metric (M-series), UNC, UNF, and custom thread profiles as specified in your technical drawings.',
    tagline: 'Threads that hold. Standards that matter.',
    specs: [
      { label: 'Metric Range', value: 'M2 – M30' },
      { label: 'Thread Standards', value: 'ISO / DIN / BS' },
      { label: 'Pitch Accuracy', value: 'Per standard' },
      { label: 'Fit Classes', value: '6H, 5H, 4H' },
    ],
    capabilities: [
      'Through-hole and blind-hole tapping',
      'Metric coarse and fine pitch',
      'UNC / UNF inch threads',
      'Spark-plug and pipe threads',
      'Go/No-Go gauge verification',
    ],
    accent: '#D4982A',
  },
];

function Services() {
  const [active, setActive] = useState('drilling');
  const svc = services.find(s => s.id === active);

  return (
    <div className="services-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero__bg grid-bg" />
        <div className="container page-hero__content">
          <AnimatedSection>
            <span className="label">What We Do</span>
            <h1 className="display-lg" style={{ marginTop: '1rem' }}>
              Three Operations.<br />
              <span className="text-accent">Done Right.</span>
            </h1>
            <p className="body-lg text-secondary" style={{ maxWidth: '520px', marginTop: '1.25rem' }}>
              We specialize in three precision machining operations performed according to your technical drawings. No guesswork. No deviations.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Service Tabs */}
      <section className="section services-detail">
        <div className="container">
          {/* Tab Nav */}
          <div className="services-tabs">
            {services.map(s => (
              <button
                key={s.id}
                className={`services-tab${active === s.id ? ' services-tab--active' : ''}`}
                onClick={() => setActive(s.id)}
              >
                {s.title}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="services-content" key={active}>
            <div className="services-content__left">
              <AnimatedSection>
                <span className="label" style={{ marginBottom: '1rem', display: 'block' }}>{svc.id.toUpperCase()} OPERATIONS</span>
                <h2 className="display-md" style={{ marginBottom: '0.5rem' }}>{svc.title}</h2>
                <p className="services-tagline">{svc.tagline}</p>
                <p className="body-md text-secondary" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>{svc.desc}</p>

                <div className="services-capabilities">
                  <div className="label" style={{ marginBottom: '1rem', color: '#706860' }}>CAPABILITIES</div>
                  {svc.capabilities.map(c => (
                    <div key={c} className="services-cap-item">
                      <span className="services-cap-dot" />
                      <span className="body-sm">{c}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ marginTop: '2.5rem', display: 'inline-flex' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Request Quote for {svc.title}
                </a>
              </AnimatedSection>
            </div>

            <div className="services-content__right">
              <AnimatedSection delay={0.2}>
                <div className="services-specs-card">
                  <div className="services-specs-card__header label">SPECIFICATIONS</div>
                  {svc.specs.map(spec => (
                    <div key={spec.label} className="services-spec-row">
                      <span className="services-spec-label">{spec.label}</span>
                      <span className="services-spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>

                {/* Drawing reference visual */}
                <div className="services-drawing-ref">
                  <div className="label" style={{ marginBottom: '1rem', color: '#706860' }}>DRAWING COMPLIANCE</div>
                  <div className="services-drawing-items">
                    {['ISO 2768 General Tolerances', 'Customer Drawing Priority', 'DIN Standards Support', 'Material Callout Respected'].map(item => (
                      <div key={item} className="services-drawing-item">
                        <span className="services-drawing-check">✓</span>
                        <span className="body-sm text-secondary">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;