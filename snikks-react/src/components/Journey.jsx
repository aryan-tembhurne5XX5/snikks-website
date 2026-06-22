import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', title: 'Farmer Partners', desc: 'Local banana farmers in Burhanpur supply hand-picked, premium grade raw bananas directly to our factory.', detail: 'Madhya Pradesh Banana Farmers\nDirect Procurement' },
  { num: '02', title: 'Banana Harvest', desc: 'The finest Nendran and raw banana varieties are carefully selected for maximum crunch and natural flavour.', detail: 'Nendran Variety\nHand Sorted' },
  { num: '03', title: 'Processing', desc: 'Precision slicing, seasoning with all-natural spices, fried exclusively in rice bran oil — never palm oil.', detail: 'Rice Bran Oil Only\nZero Additives' },
  { num: '04', title: 'Quality Check', desc: "Rigorous quality control ensures every chip meets Snikks' premium standard — crunchy, flavourful, clean.", detail: 'FSSAI Compliant\nZero Compromise' },
  { num: '05', title: 'Premium Packaging', desc: 'Sealed in bold, vibrant packaging that preserves freshness and makes a statement on every shelf.', detail: 'Nitrogen Flushed\nExtended Shelf Life' },
  { num: '06', title: 'Delivered Fresh', desc: 'From our Burhanpur factory straight to your hands. Fresh crunch, every single time.', detail: 'Pan India Delivery\nFast Shipping' },
];

export default function Journey() {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const innerRef = useRef(null);
  const progressRef = useRef(null);
  const { cssVars, flavorData } = useFlavor();

  useEffect(() => {
    const inner = innerRef.current;
    const sticky = stickyRef.current;
    const section = sectionRef.current;
    const fill = progressRef.current;
    if (!inner || !sticky || !section) return;

    const trackContainer = inner.parentElement;
    const trackW = inner.scrollWidth - trackContainer.clientWidth + 64;

    // Set the spacer height
    const spacer = section.querySelector('.journey-spacer');
    if (spacer) {
      spacer.style.height = trackW + sticky.offsetHeight + 'px';
      spacer.style.display = 'block';
    }

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: `+=${trackW}`,
      pin: sticky,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set(inner, { x: -p * trackW });
        if (fill) {
          fill.style.width = `${p * 100}%`;
        }
        // Reveal steps
        const stepEls = inner.querySelectorAll('.jstep');
        const stepIdx = Math.floor(p * stepEls.length);
        stepEls.forEach((s, i) => {
          if (i <= stepIdx) {
            gsap.to(s, { opacity: 1, x: 0, scale: 1, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
          }
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section id="journey" className="journey-section" ref={sectionRef} style={cssVars}>
      <div className="journey-sticky" ref={stickyRef}>
        <div className="journey-header">
          <p className="eyebrow" style={{ color: flavorData.color }}>From Farm to Pack</p>
          <h2 className="section-h2">
            Every step.<br />
            <span style={{ color: flavorData.color }}>Every crunch.</span>
          </h2>
        </div>

        <div className="journey-track">
          <div className="journey-inner" ref={innerRef}>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="jstep"
                style={{ opacity: 0, transform: 'translateX(60px) scale(0.95)' }}
                whileHover={{ borderColor: flavorData.color, background: 'rgba(255,255,255,0.05)', y: -6 }}
              >
                <div className="jstep-num" style={{ color: flavorData.color }}>{step.num}</div>
                <h3 className="jstep-title">{step.title}</h3>
                <p className="jstep-desc">{step.desc}</p>
                <div className="jstep-detail" style={{ color: flavorData.color }}>
                  {step.detail.split('\n').map((line, j) => (
                    <span key={j}>{line}{j === 0 && <br />}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="journey-progress">
          <div
            className="jp-fill"
            ref={progressRef}
            style={{ background: flavorData.gradient, width: '0%' }}
          />
        </div>
      </div>
      <div className="journey-spacer" style={{ display: 'none' }} />
    </section>
  );
}
