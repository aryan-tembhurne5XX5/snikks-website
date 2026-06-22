import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

const stats = [
  { target: 5, label: 'Bold Flavours', start: 0 },
  { target: 100, label: '% Rice Bran Oil', start: 0 },
  { target: 0, label: '% Palm Oil', start: 100 },
  { target: 1, label: 'Crunch Revolution', start: 0 },
];

const flags = [
  'Made in Madhya Pradesh',
  'Govt. Backed Startup',
  'Global Ambition',
  'Farmer First',
];

function Counter({ start, target, duration = 2 }) {
  const [value, setValue] = useState(start);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    function update(now) {
      const t = Math.min((now - startTime) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(start + (target - start) * ease));
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }, [inView, start, target, duration]);

  return <span ref={ref}>{value}</span>;
}

export default function Vision() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { cssVars, flavorData } = useFlavor();

  const visionLines = [
    { text: "We're not building", accent: false, big: false },
    { text: "a snack company.", accent: true, big: false },
    { text: "We're building", accent: false, big: false },
    { text: "India's next", accent: false, big: true },
    { text: "global food brand.", accent: true, big: true },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18 } },
  };

  const lineVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="vision" className="vision section-dark" style={cssVars}>
      <div
        className="vision-bg"
        style={{
          background: `radial-gradient(ellipse at 50% 30%, ${flavorData.glow}, transparent 60%),
                       radial-gradient(ellipse at 20% 80%, rgba(245,200,66,0.06), transparent 40%)`,
          transition: 'background 0.8s',
        }}
      />
      <div className="container">
        <motion.div
          className="vision-content"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p className="eyebrow center" variants={fadeUp} style={{ color: flavorData.color }}>
            Our Ambition
          </motion.p>

          <div className="vision-statement">
            {visionLines.map((line, i) => (
              <motion.div
                key={i}
                className={`vs-line ${line.big ? 'vs-big' : ''} ${line.accent ? 'vs-accent' : ''}`}
                variants={lineVariant}
                style={line.accent ? { color: flavorData.color } : {}}
                whileHover={{ color: '#fff', x: 10, transition: { duration: 0.3 } }}
              >
                {line.text}
              </motion.div>
            ))}
          </div>

          <motion.div className="vision-stats" variants={fadeUp}>
            {stats.map((stat, i) => (
              <div key={i} className="vstat">
                <div
                  className="vstat-num"
                  style={{ background: flavorData.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                >
                  <Counter start={stat.start} target={stat.target} />
                </div>
                <div className="vstat-label">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div className="vision-flags" variants={fadeUp}>
            {flags.map((flag, i) => (
              <motion.div
                key={i}
                className="vflag"
                whileHover={{ borderColor: flavorData.color, color: flavorData.color }}
              >
                {flag}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
