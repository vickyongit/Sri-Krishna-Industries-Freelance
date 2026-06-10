import React, { useRef, useEffect, useState } from 'react';

function AnimatedSection({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
  threshold = 0.15,
  tag: Tag = 'div',
  ...props
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      className={`anim-${animation}${inView ? ' in-view' : ''} ${className}`}
      style={{ transitionDelay: inView ? `${delay}s` : '0s' }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default AnimatedSection;