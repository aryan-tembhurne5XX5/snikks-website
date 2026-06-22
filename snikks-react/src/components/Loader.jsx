import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

export default function Loader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const { flavorData } = useFlavor();
  const intervalRef = useRef();

  useEffect(() => {
    let p = 0;
    intervalRef.current = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(intervalRef.current);
        setTimeout(() => {
          setIsVisible(false);
          setTimeout(onComplete, 700);
        }, 400);
      }
      setProgress(Math.min(p, 100));
    }, 120);
    return () => clearInterval(intervalRef.current);
  }, [onComplete]);

  const emojis = ['🍌', '🍟', '⚡', '✨', '🌿', '💥', '🔥'];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="loader-bg" />
          <div className="loader-content">
            <div className="loader-chips-rain">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className="falling-chip"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDuration: `${1.2 + Math.random() * 1.2}s`,
                    animationDelay: `${Math.random() * 1.2}s`,
                    fontSize: `${1.2 + Math.random() * 1.8}rem`,
                  }}
                >
                  {emojis[Math.floor(Math.random() * emojis.length)]}
                </span>
              ))}
            </div>
            <motion.div
              className="loader-logo-wrap"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'backOut' }}
            >
              <img
                src="/Photos/clean/logo_wordmark.png"
                alt="Snikks"
                className="loader-logo-img"
                style={{ filter: `drop-shadow(0 0 40px ${flavorData.glow})` }}
              />
            </motion.div>
            <div className="loader-bar-wrap">
              <div className="loader-bar">
                <motion.div
                  className="loader-fill"
                  style={{ background: `linear-gradient(90deg, ${flavorData.color}, #F5C842)` }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </div>
            </div>
            <motion.p
              className="loader-tagline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Crunching something epic…
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
