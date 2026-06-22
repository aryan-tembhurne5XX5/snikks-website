import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

const badges = [
  { label: 'NO Palm Oil', sub: 'Uses heart-healthy rice bran oil' },
  { label: 'Gluten Free', sub: 'Safe for all snackers' },
  { label: 'Zero Trans Fat', sub: 'Clean label promise' },
  { label: 'No Onion Garlic', sub: 'Jain & Sattvic friendly' },
  { label: 'Rice Bran Oil', sub: 'Rich in Vitamin E. Low in saturated fats. Better for your heart.', wide: true },
  { label: '100% Real Banana', sub: 'No artificial flavours. No preservatives. Just the real deal.', wide: true },
];

export default function Health() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { cssVars, flavorData } = useFlavor();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  const badgeVariant = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } },
  };

  return (
    <section id="health" className="health section-light" style={cssVars}>
      <div className="container">
        <motion.div
          className="health-grid"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <div className="health-copy">
            <motion.p className="eyebrow" variants={fadeUp} style={{ color: flavorData.color }}>
              Clean. Pure. Bold.
            </motion.p>
            <motion.h2 className="section-h2" variants={fadeUp}>
              <span className="split-line">Snack Smart.</span>
              <span className="split-line" style={{ color: flavorData.color }}>Snack Clean.</span>
            </motion.h2>
            <motion.p className="health-para" variants={fadeUp}>
              We believe what goes inside matters as much as what's on the outside.
              Snikks is built on honest ingredients, transparent sourcing, and bold flavours without any of the bad stuff.
            </motion.p>
            <motion.img
              src="/Photos/clean/chips_bowl.png"
              alt="Snikks Banana Chips"
              className="health-ingr-img"
              variants={fadeUp}
              style={{ opacity: 1, transform: 'none' }}
            />
            <motion.img
              src="/Photos/clean/natural_ing.png"
              alt="Natural Ingredients"
              className="health-decor natural-ing"
              variants={fadeUp}
            />
          </div>

          <motion.div
            className="health-badges-grid"
            variants={containerVariants}
          >
            {badges.map((badge, i) => (
              <motion.div
                key={i}
                className={`hbadge ${badge.wide ? 'hbadge-wide' : ''}`}
                variants={badgeVariant}
                whileHover={{ borderColor: flavorData.color, y: -4, scale: 1.03 }}
              >
                <div className="hbadge-label">{badge.label}</div>
                <div className="hbadge-sub">{badge.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
