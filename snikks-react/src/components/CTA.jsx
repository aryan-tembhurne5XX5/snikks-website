import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { cssVars, flavorData } = useFlavor();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="cta" className="cta-section" style={cssVars}>
      <div className="cta-bg" style={{ background: flavorData.gradient, transition: 'background 0.6s' }} />
      <div className="cta-noise" />
      <div className="container">
        <motion.div
          className="cta-content"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div
            className="cta-product-float"
            variants={fadeUp}
            style={{ opacity: 1 }}
          >
            <motion.img
              src="/Photos/clean/packs_all_fanned.png"
              alt="All Snikks Flavours"
              className="cta-fan-img"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <img src="/Photos/clean/shop now.png" alt="Shop Now" className="shop-now-img" />
          </motion.div>

          <motion.p
            className="eyebrow center"
            variants={fadeUp}
            style={{ color: 'rgba(255,255,255,0.7)' }}
          >
            Join the Revolution
          </motion.p>

          <motion.h2 className="cta-h2" variants={fadeUp} style={{ opacity: 1 }}>
            Become part of the<br /><em>Crunch Cult.</em>
          </motion.h2>

          <motion.p className="cta-sub" variants={fadeUp} style={{ opacity: 1 }}>
            Order Snikks, become a distributor, or follow our flavour journey across India.
          </motion.p>

          <motion.div className="cta-btns" variants={fadeUp} style={{ opacity: 1 }}>
            <motion.a
              href="mailto:hello@snikks.in"
              className="btn btn-white"
              whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}
              whileTap={{ scale: 0.97 }}
            >
              Order Now
            </motion.a>
            <motion.a
              href="mailto:distribute@snikks.in"
              className="btn btn-outline-white"
              whileHover={{ background: 'rgba(255,255,255,0.1)', borderColor: '#fff' }}
              whileTap={{ scale: 0.97 }}
            >
              Become Distributor
            </motion.a>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-white"
              whileHover={{ background: 'rgba(255,255,255,0.1)', borderColor: '#fff' }}
              whileTap={{ scale: 0.97 }}
            >
              Follow Journey
            </motion.a>
          </motion.div>

          <motion.div className="cta-meta" variants={fadeUp} style={{ opacity: 1 }}>
            <span>🏢 Crisp & Co, Burhanpur, Madhya Pradesh</span>
            <span>·</span>
            <span>🇮🇳 Made in India</span>
            <span>·</span>
            <span>🌿 No Palm Oil</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
