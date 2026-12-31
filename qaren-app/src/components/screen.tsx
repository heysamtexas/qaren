import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Page frame: themed background, safe-area padding, scrolls by default. */
export function Screen({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const pad = {
    paddingTop: insets.top + Spacing.three,
    paddingBottom: insets.bottom + 96,
    paddingHorizontal: Spacing.three + 2,
    gap: Spacing.three,
  };
  if (!scroll) {
    return <View style={[{ flex: 1, backgroundColor: t.colors.paper }, pad]}>{children}</View>;
  }
  return (
    <ScrollView style={{ flex: 1, backgroundColor: t.colors.paper }} contentContainerStyle={pad}>
      {children}
    </ScrollView>
  );
}
