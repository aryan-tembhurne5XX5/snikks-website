import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useFlavor } from '../context/FlavorContext';

const navLinks = [
  { href: '#why', label: 'Why Snikks' },
  { href: '#products', label: 'Products' },
  { href: '#founder', label: 'Founder' },
  { href: '#journey', label: 'Journey' },
  { href: '#health', label: 'Health' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { flavorData, cssVars } = useFlavor();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 80);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <motion.nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 2.5 }}
      style={cssVars}
    >
      <div className="nav-inner">
        <a href="#hero" className="nav-logo-link" onClick={(e) => handleNavClick(e, '#hero')}>
          <img src="/Photos/clean/logo_wordmark.png" alt="Snikks" className="nav-logo-img" />
        </a>

        <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`nav-link ${activeSection === href ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, href)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <motion.a
          href="#cta"
          className="nav-cta-btn"
          onClick={(e) => handleNavClick(e, '#cta')}
          style={{ background: flavorData.gradient }}
          whileHover={{ scale: 1.05, y: -2, boxShadow: `0 8px 30px ${flavorData.glow}` }}
          whileTap={{ scale: 0.97 }}
        >
          Order Now
        </motion.a>

        <button
          className={`hamburger ${mobileOpen ? 'active' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </motion.nav>
  );
}
