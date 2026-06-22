import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

const pillars = [
  { title: 'Supports Farmers', desc: "Direct from banana farmers of Madhya Pradesh, India's banana heartland." },
  { title: 'Healthier Oils', desc: 'Rice bran oil only. Never palm oil. Your heart, the planet — both win.' },
  { title: 'Indian → Global', desc: "Born in Burhanpur. Destined for the world. India's snack on the global stage." },
  { title: 'Own Factory', desc: 'From raw banana to crispy pack — everything under our roof. Zero middlemen.' },
];

const images = [
  { src: '/Photos/clean/3.png', alt: 'Snikks flavour lineup', label: 'Natural Ingredients' },
  { src: '/Photos/clean/2.png', alt: 'Snikks Tomato Rasila', label: 'Premium Packaging' },
  { src: '/Photos/clean/1.png', alt: 'Full lineup', label: 'Crunch Cult', transparent: true },
];

export default function WhySnikks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { cssVars, flavorData } = useFlavor();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const leftItem = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const rightItem = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="why" className="why section-dark" style={cssVars}>
      <div className="container">
        <motion.div
          className="why-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <div className="why-copy">
            <motion.p className="eyebrow" variants={leftItem} style={{ color: flavorData.color }}>Why Snikks?</motion.p>
            <motion.h2 className="section-h2" variants={leftItem}>
              <span className="split-line">More than a snack.</span>
              <span className="split-line">A movement.</span>
            </motion.h2>

            <div className="why-pillars">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={i}
                  className="pillar"
                  variants={leftItem}
                  whileHover={{ borderColor: flavorData.color, background: 'rgba(255,255,255,0.05)', x: 6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="pillar-body">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="why-images">
            {images.map((img, i) => (
              <motion.div
                key={i}
                className="why-img-card"
                variants={rightItem}
                whileHover={{ y: -6, scale: 1.01 }}
              >
                <img src={img.src} alt={img.alt} className={img.transparent ? 'img-transparent' : ''} />
                <div className="wic-label">{img.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
