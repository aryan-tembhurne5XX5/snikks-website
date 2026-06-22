import { useRef, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

const trustBadges = ['No Palm Oil', 'Gluten Free', 'Zero Trans Fat'];
const orbitLabels = [
  { label: 'No Palm Oil', color: '#F5C842', pos: { top: '15%', right: '-10%' } },
  { label: 'Rice Bran Oil', color: '#7CB342', pos: { top: '50%', right: '-15%' } },
  { label: 'Gluten Free', color: '#E53935', pos: { bottom: '20%', right: '-8%' } },
];

export default function Hero() {
  const { flavorData, activeFlavor, cssVars } = useFlavor();
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 0.75]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Canvas particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const flavorColors = {
      tomato: ['229,57,53', '192,57,43', '245,200,66'],
      mint: ['124,179,66', '85,139,47', '245,200,66'],
      cocktail: ['142,36,170', '106,27,154', '245,200,66'],
      cream: ['251,140,0', '230,81,0', '245,200,66'],
      rasila: ['183,28,28', '127,0,0', '245,100,50'],
    };

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const cols = flavorColors[activeFlavor] || flavorColors.tomato;
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.5 + Math.random() * 3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.2 - Math.random() * 0.5,
      alpha: 0.3 + Math.random() * 0.5,
      col: cols[Math.floor(Math.random() * cols.length)],
    }));

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.0008;
        if (p.y < -20 || p.alpha <= 0) {
          p.x = Math.random() * canvas.width;
          p.y = canvas.height + 10;
          p.alpha = 0.3 + Math.random() * 0.5;
          const nc = flavorColors[activeFlavor] || flavorColors.tomato;
          p.col = nc[Math.floor(Math.random() * nc.length)];
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.col},${p.alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [activeFlavor]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="hero" className="hero" ref={sectionRef} style={cssVars}>
      <div
        className="hero-gradient"
        style={{
          background: `radial-gradient(ellipse at 70% 50%, ${flavorData.glow} 0%, transparent 60%),
                       radial-gradient(ellipse at 0% 100%, rgba(245,200,66,0.06) 0%, transparent 50%),
                       #0A0A0A`,
          transition: 'background 0.8s ease'
        }}
      />
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-rings">
        {[420, 560, 720].map((size, i) => (
          <div
            key={i}
            className={`hring hring-${i + 1}`}
            style={{ width: size, height: size, borderColor: i === 0 ? flavorData.glow : undefined }}
          />
        ))}
      </div>

      <motion.div
        className="hero-content-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="hero-copy">
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="hbadge-dot" style={{ background: flavorData.color, boxShadow: `0 0 8px ${flavorData.color}` }} />
            <span>Made in Burhanpur, Madhya Pradesh</span>
          </motion.div>

          <h1 className="hero-h1">
            <motion.span className="h1-line" variants={itemVariants}>Snikks.</motion.span>
            <motion.span className="h1-line h1-sub" variants={itemVariants}>Not Just Chips.</motion.span>
            <motion.span
              className="h1-line h1-accent"
              variants={itemVariants}
              style={{ background: flavorData.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
            >
              A Crunch Revolution.
            </motion.span>
          </h1>

          <motion.p className="hero-desc" variants={itemVariants}>
            India's boldest banana chips. No palm oil. No compromise.
            Crafted with rice bran oil in the heart of India's banana belt.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <motion.a
              href="#products"
              className="btn btn-primary"
              style={{ background: flavorData.gradient, boxShadow: `0 4px 30px ${flavorData.glow}` }}
              whileHover={{ y: -3, boxShadow: `0 12px 50px ${flavorData.glow}` }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => { e.preventDefault(); document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <span>Explore Flavours</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
            <motion.a
              href="#why"
              className="btn btn-ghost"
              whileHover={{ borderColor: flavorData.color, color: flavorData.color }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => { e.preventDefault(); document.querySelector('#why')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              Our Story
            </motion.a>
          </motion.div>

          <motion.div className="hero-trust" variants={itemVariants}>
            {trustBadges.map((badge) => (
              <motion.div key={badge} className="trust-chip" whileHover={{ borderColor: flavorData.color, background: 'rgba(255,255,255,0.09)' }}>
                {badge}
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero-product-wrap"
          variants={itemVariants}
          style={{ scale: imgScale, y: imgY }}
        >
          <motion.div
            className="hero-product-glow"
            style={{ background: `radial-gradient(circle, ${flavorData.glow} 0%, transparent 70%)` }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <img src="/Photos/clean/banana_tomato_decor.png" className="floating-decor banana-tomato" alt="Decor" />
          <motion.img
            key={activeFlavor}
            src={flavorData.heroImg}
            alt="Snikks Banana Chips"
            className="hero-product-img"
            initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -22, 0] }}
            transition={{
              opacity: { duration: 0.4 },
              scale: { duration: 0.5, ease: 'backOut' },
              rotate: { duration: 0.5 },
              y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
            }}
          />

          {orbitLabels.map((item, i) => (
            <motion.div
              key={i}
              className="orbit-label"
              style={item.pos}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5 + i * 0.15, duration: 0.6 }}
            >
              <span className="ol-dot" style={{ background: item.color }} />
              {item.label}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <div className="scroll-line" />
        <span>Scroll to discover</span>
      </motion.div>
    </section>
  );
}
