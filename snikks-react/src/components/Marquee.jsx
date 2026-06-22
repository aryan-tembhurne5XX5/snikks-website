import { useFlavor } from '../context/FlavorContext';

const marqueeItems = [
  'BANANA CHIPS', 'NO PALM OIL', 'GLUTEN FREE', 'CRUNCH CULT',
  'MADE IN INDIA', 'ZERO TRANS FAT',
];

export default function Marquee() {
  const { flavorData } = useFlavor();
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-section" style={{ background: flavorData.gradient }}>
      <div className="marquee-track">
        <div className="marquee-inner">
          {items.map((text, i) => (
            <span key={i}>
              {i > 0 && <span className="mdot">✦</span>}
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
