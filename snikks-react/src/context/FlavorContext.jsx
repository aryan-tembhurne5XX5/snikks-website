import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { FLAVORS } from '../data/flavors';

const FlavorContext = createContext();

export function FlavorProvider({ children }) {
  const [activeFlavor, setActiveFlavor] = useState('tomato');

  const flavorData = useMemo(() => FLAVORS[activeFlavor], [activeFlavor]);

  const changeFlavor = useCallback((flavor) => {
    if (FLAVORS[flavor]) setActiveFlavor(flavor);
  }, []);

  const cssVars = useMemo(() => ({
    '--fl-primary': flavorData.color,
    '--fl-dark': flavorData.dark,
    '--fl-light': flavorData.light,
    '--fl-glow': flavorData.glow,
    '--fl-gradient': flavorData.gradient,
  }), [flavorData]);

  return (
    <FlavorContext.Provider value={{ activeFlavor, flavorData, changeFlavor, cssVars }}>
      {children}
    </FlavorContext.Provider>
  );
}

export function useFlavor() {
  const ctx = useContext(FlavorContext);
  if (!ctx) throw new Error('useFlavor must be used within FlavorProvider');
  return ctx;
}
