import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * स्क्रॉल-प्रेरित प्रकटीकरण — GSAP + ScrollTrigger
 * • सामग्री CSS में सदैव दृश्य रहती है; एनिमेशन केवल JS सक्रिय होने पर ही लागू होता है।
 * • reduced-motion सेटिंग पर कोई एनिमेशन नहीं।
 * • stagger > 0 होने पर सीधे संतान-तत्व क्रमशः प्रकट होते हैं।
 */
export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  y = 28,
  x = 0,
  scale = 1,
  delay = 0,
  duration = 0.9,
  stagger = 0,
  start = 'top 86%',
  once = true,
  ...rest
}) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const ctx = gsap.context(() => {
      const targets = stagger > 0 ? Array.from(el.children) : el;
      if (!targets || (targets.length === 0 && Array.isArray(targets))) return;
      gsap.fromTo(
        targets,
        { opacity: 0, y, x, scale },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start, once },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [reduced, y, x, scale, delay, duration, stagger, start, once]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
