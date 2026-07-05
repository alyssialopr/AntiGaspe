import { useColorSchemeContext } from '@/contexts/color-scheme-context';

export function useColorScheme() {
  return useColorSchemeContext().colorScheme;
}
