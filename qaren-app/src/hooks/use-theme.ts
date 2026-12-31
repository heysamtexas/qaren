import { themes, type Theme } from '@/constants/theme';
import { useProfile } from '@/store/profile';

export function useTheme(): Theme {
  const classic = useProfile((s) => s.classicMode);
  return classic ? themes.classic : themes.modern;
}
