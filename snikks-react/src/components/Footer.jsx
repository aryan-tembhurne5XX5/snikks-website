import { useFlavor } from '../context/FlavorContext';

export default function Footer() {
  const { cssVars, flavorData } = useFlavor();

  return (
    <footer className="footer" style={cssVars}>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/Photos/clean/logo_wordmark.png" alt="Snikks" className="footer-logo" />
            <p>India's boldest banana chips brand.<br />Crafted with love in Burhanpur, MP.</p>
            <p className="footer-tagline" style={{ color: flavorData.color }}>Innovation you can munch on.</p>
          </div>
          <div className="footer-nav">
            <h4>Navigate</h4>
            {['Why Snikks', 'Products', 'Founder', 'Farm to Pack', 'Health'].map((label, i) => {
              const hrefs = ['#why', '#products', '#founder', '#journey', '#health'];
              return (
                <a
                  key={i}
                  href={hrefs[i]}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(hrefs[i])?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {label}
                </a>
              );
            })}
          </div>
          <div className="footer-contact">
            <h4>Connect</h4>
            <a href="mailto:hello@snikks.in">hello@snikks.in</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <p>Under Crisp & Co<br />Burhanpur, Madhya Pradesh</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Snikks – Crisp & Co. All rights reserved.</p>
          <p>Made with ❤️ in India. <span className="footer-crunch" style={{ color: flavorData.color }}>One crunchy bite at a time.</span></p>
        </div>
      </div>
    </footer>
  );
}
