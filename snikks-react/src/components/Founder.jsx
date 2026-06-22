import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

const timeline = [
  { year: '2020', title: 'The Leap of Faith', desc: 'Harshal Lande walks away from a high-paying multinational job. Everyone said "why?" He said "why not?"' },
  { year: '2021', title: 'Building in Burhanpur', desc: "In India's banana heartland, Harshal builds Crisp & Co's first factory — brick by brick, dream by dream." },
  { year: '2022', title: 'Snikks is Born', desc: 'The brand launches with a bold vision: modernise traditional banana chips for the Indian premium snacking market.' },
  { year: '2023', title: 'Government Backed', desc: 'Snikks earns recognition through government startup initiatives. Validation you can taste in every crunchy bite.' },
  { year: '2024+', title: 'Going Global', desc: "Snikks is on an unstoppable path — putting Indian snacks on the world map. Join the Crunch Cult.", highlight: true },
];

export default function Founder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { cssVars, flavorData } = useFlavor();

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 50%'],
  });
  const lineFill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="founder" className="founder section-dark" style={cssVars}>
      <div className="founder-bg-art" />
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p className="eyebrow center" variants={fadeUp} style={{ color: flavorData.color }}>
            The Founder Story
          </motion.p>
          <motion.h2 className="section-h2 center" variants={fadeUp}>
            <span className="split-line">From Corporate</span>
            <span className="split-line" style={{ color: flavorData.color }}>to Crunch Factory.</span>
          </motion.h2>

          <div className="timeline" ref={timelineRef}>
            <div className="timeline-line">
              <motion.div
                className="timeline-line-fill"
                style={{
                  height: lineFill,
                  background: `linear-gradient(to bottom, ${flavorData.color}, transparent)`,
                }}
              />
            </div>

            {timeline.map((item, i) => {
              const isRight = i % 2 !== 0;
              return (
                <motion.div
                  key={i}
                  className={`tlitem ${isRight ? 'tlitem-right' : ''}`}
                  initial={{ opacity: 0, x: isRight ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    className="tl-dot"
                    style={{ background: flavorData.gradient, boxShadow: `0 0 20px ${flavorData.glow}` }}
                  >
                    {item.year}
                  </div>
                  <motion.div
                    className={`tl-card ${item.highlight ? 'highlight-card' : ''}`}
                    whileHover={{ borderColor: flavorData.color }}
                    style={item.highlight ? { borderColor: flavorData.color, background: `${flavorData.color}10` } : {}}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="founder-quote"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="fq-marks" style={{ color: flavorData.color }}>"</div>
            <blockquote>
              Innovation you can munch on.<br />
              Here's to making India proud — one crunchy bite at a time.
            </blockquote>
            <cite style={{ color: flavorData.color }}>— Harshal Lande, Founder, Snikks / Crisp & Co</cite>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
