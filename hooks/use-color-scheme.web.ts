import { useEffect, useState } from 'react';

import { useColorSchemeContext } from '@/contexts/color-scheme-context';

/**
 * To support static rendering, this value needs to be re-calculated on the client side for web
 */
export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const { colorScheme } = useColorSchemeContext();

  if (hasHydrated) {
    return colorScheme;
  }

  return 'light';
}
