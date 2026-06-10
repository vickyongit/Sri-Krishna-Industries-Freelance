import React from 'react';
import AnimatedSection from '../../components/AnimatedSection/AnimatedSection';
import './Industries.css';

const WHATSAPP = 'https://wa.me/919999999999?text=Hello%20Sri%20Krishna%20Industries%2C%20I%20am%20interested%20in%20your%20services.';

const industries = [
  {
    name: 'Railway',
    desc: 'Railway components demand the highest dimensional accuracy and material standards. We machine parts that go into bogies, couplings, axle assemblies, and structural components — all to RDSO and customer-specified drawings.',
    items: ['Bogie components', 'Coupling parts', 'Structural brackets', 'Safety-critical fastener holes'],
    icon: '🚂',
  },
  {
    name: 'Industrial Manufacturing',
    desc: 'Industrial machinery requires high-volume, consistent machining. We support OEMs and Tier-1 suppliers with repeatable drilling, tapping, and chamfering on production components.',
    items: ['Pump housings', 'Gearbox components', 'Flange parts', 'Frame assemblies'],
    icon: '🏭',
  },
  {
    name: 'Engineering & Fabrication',
    desc: 'Engineering workshops and fabricators rely on us to complete machined features on their fabricated assemblies. We integrate smoothly into your production workflow.',
    items: ['Fabricated frames', 'Structural plates', 'Custom assemblies', 'Prototype components'],
    icon: '⚙️',
  },
  {
    name: 'Automotive',
    desc: 'Automotive parts require tight tolerances and high repeatability. We handle sub-assemblies and individual components destined for vehicle manufacturing.',
    items: ['Mounting brackets', 'Sub-frame parts', 'Engine components', 'Drivetrain hardware'],
    icon: '🔩',
  },
  {
    name: 'Defence & Aerospace',
    desc: 'Defence and aerospace components require zero-defect machining. We apply enhanced inspection protocols for components in this sector.',
    items: ['Structural parts', 'Equipment housings', 'Precision fixtures', 'Critical fastener interfaces'],
    icon: '🛡️',
  },
  {
    name: 'General Manufacturing',
    desc: 'We serve general manufacturers across Telangana and beyond who need reliable sub-contract machining for occasional or ongoing requirements.',
    items: ['Custom one-offs', 'Batch production', 'Repeat orders', 'Urgent requirements'],
    icon: '🔧',
  },
];

function Industries() {
  return (
    <div className="industries-page">
      <section className="page-hero">
        <div className="page-hero__bg grid-bg" />
        <div className="container page-hero__content">
          <AnimatedSection>
            <span className="label">Where Our Parts Go</span>
            <h1 className="display-lg" style={{ marginTop: '1rem' }}>
              Industries We<br />
              <span className="text-accent">Serve.</span>
            </h1>
            <p className="body-lg text-secondary" style={{ maxWidth: '520px', marginTop: '1.25rem' }}>
              Our machined components find their place in railways, factories, defence systems, and machines across the country.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="industries-detail-grid">
            {industries.map((ind, i) => (
              <AnimatedSection key={ind.name} delay={(i % 2) * 0.1} className="industry-detail-card">
                <div className="industry-detail-card__header">
                  <span className="industry-detail-card__icon">{ind.icon}</span>
                  <h2 className="industry-detail-card__title heading-lg">{ind.name}</h2>
                </div>
                <p className="industry-detail-card__desc body-md text-secondary">{ind.desc}</p>
                <div className="industry-detail-card__items">
                  {ind.items.map(item => (
                    <span key={item} className="industry-detail-card__item">
                      <span style={{ color: 'var(--amber-500)', marginRight: '0.4rem' }}>→</span>
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="industry-detail-card__cta"
                >
                  Enquire for {ind.name}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Industries;