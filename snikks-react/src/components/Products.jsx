import { useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';
import { FLAVORS, FLAVOR_ORDER, FLAVOR_IMAGES } from '../data/flavors';

const tabColors = {
  tomato: '#E53935',
  mint: '#7CB342',
  cocktail: '#8E24AA',
  cream: '#FB8C00',
  rasila: '#B71C1C',
};

export default function Products() {
  const { activeFlavor, changeFlavor, flavorData, cssVars } = useFlavor();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const fires = Math.round(flavorData.crunch / 20);

  return (
    <section id="products" className="products section-light" style={{ ...cssVars, transition: 'background 0.5s' }}>
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p className="eyebrow center" variants={fadeUp} style={{ color: flavorData.color }}>Pick Your Crunch</motion.p>
          <motion.h2 className="section-h2 center" variants={fadeUp}>
            <span className="split-line">5 Bold Flavours.</span>
            <span className="split-line" style={{ color: flavorData.color }}>Infinite Cravings.</span>
          </motion.h2>

          {/* Flavor Tabs */}
          <motion.div className="flavor-tabs" variants={fadeUp}>
            {FLAVOR_ORDER.map((flavor) => (
              <motion.button
                key={flavor}
                className={`ftab ${activeFlavor === flavor ? 'active' : ''}`}
                onClick={() => changeFlavor(flavor)}
                style={
                  activeFlavor === flavor
                    ? { background: FLAVORS[flavor].gradient, color: '#fff', borderColor: 'transparent', boxShadow: `0 4px 20px ${FLAVORS[flavor].glow}` }
                    : {}
                }
                whileHover={{ scale: 1.05, borderColor: tabColors[flavor] }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="ftab-dot" style={{ background: tabColors[flavor] }} />
                {FLAVORS[flavor].name}
              </motion.button>
            ))}
          </motion.div>

          {/* Product Stage */}
          <motion.div className="product-stage" variants={fadeUp}>
            <div className="product-blob" style={{
              background: `radial-gradient(circle, ${flavorData.light}, transparent 70%)`,
              transition: 'background 0.6s'
            }} />

            <div className="product-display">
              <div className="pd-image-wrap">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeFlavor}
                    src={flavorData.heroImg}
                    alt={flavorData.name}
                    className="pd-image active"
                    initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.85, rotate: 5 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    style={{ filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.25))' }}
                  />
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFlavor}
                  className="pd-info"
                  initial={{ opacity: 0, y: -15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="pdi-flavor-name" style={{ color: flavorData.color, borderColor: flavorData.color }}>
                    {flavorData.name}
                  </div>
                  <h3 className="pdi-tagline">{flavorData.tagline}</h3>
                  <p className="pdi-desc">{flavorData.desc}</p>
                  <div className="pdi-badges">
                    {flavorData.badges.map((b, i) => (
                      <span key={i}>{b}</span>
                    ))}
                  </div>
                  <div className="pdi-crunch-meter">
                    <span className="cm-label">Crunch Level</span>
                    <div className="cm-bar">
                      <motion.div
                        className="cm-fill"
                        style={{ background: flavorData.gradient }}
                        animate={{ width: `${flavorData.crunch}%` }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                    <span className="cm-val">{'🔥'.repeat(fires)}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div
              className="product-fan-wrap visible"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, ease: 'backOut', delay: 0.4 }}
            >
              <motion.img
                src="/Photos/clean/packs_all_fanned.png"
                alt="All Snikks Flavours"
                className="product-fan-img"
                whileHover={{ scale: 1.03, y: -8 }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
