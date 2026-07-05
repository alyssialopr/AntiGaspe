import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

const STORAGE_KEY = 'antigaspe.colorSchemeOverride';

type ColorScheme = 'light' | 'dark';
type ColorSchemeOverride = ColorScheme | null;

type ColorSchemeContextValue = {
  colorScheme: ColorScheme;
  isOverridden: boolean;
  toggleColorScheme: () => void;
};

const ColorSchemeContext = createContext<ColorSchemeContextValue | null>(null);

export function ColorSchemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useSystemColorScheme() ?? 'light';
  const [override, setOverride] = useState<ColorSchemeOverride>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((value) => {
      if (value === 'light' || value === 'dark') {
        setOverride(value);
      }
    });
  }, []);

  function toggleColorScheme() {
    const current = override ?? systemScheme;
    const next: ColorScheme = current === 'dark' ? 'light' : 'dark';
    setOverride(next);
    AsyncStorage.setItem(STORAGE_KEY, next);
  }

  const colorScheme = override ?? systemScheme;

  return (
    <ColorSchemeContext.Provider
      value={{ colorScheme, isOverridden: override !== null, toggleColorScheme }}>
      {children}
    </ColorSchemeContext.Provider>
  );
}

export function useColorSchemeContext() {
  const context = useContext(ColorSchemeContext);
  if (!context) {
    throw new Error('useColorSchemeContext must be used within a ColorSchemeProvider');
  }
  return context;
}
