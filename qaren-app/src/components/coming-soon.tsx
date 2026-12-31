import { View } from 'react-native';

import { Screen } from '@/components/screen';
import { Txt } from '@/components/txt';
import { useTheme } from '@/hooks/use-theme';

/** In-character placeholder for a tab whose milestone has not landed yet. */
export function ComingSoon({ eyebrow, title, body, milestone }: { eyebrow: string; title: string; body: string; milestone: string }) {
  const t = useTheme();
  return (
    <Screen>
      <Txt variant="label" color={t.colors.lawn}>
        {eyebrow}
      </Txt>
      <Txt variant="display">{title}</Txt>
      <Txt color={t.colors.muted}>{body}</Txt>
      <View style={{ borderWidth: 1.5, borderStyle: 'dashed', borderColor: t.colors.muted, borderRadius: t.radius, padding: 16 }}>
        <Txt variant="label" color={t.colors.muted}>
          Under review by the board · {milestone}
        </Txt>
      </View>
    </Screen>
  );
}
