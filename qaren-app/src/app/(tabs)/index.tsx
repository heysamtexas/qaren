import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

import { ReportCard } from '@/components/report-card';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/txt';
import { sampleReports } from '@/content/sample-reports';
import { useTheme } from '@/hooks/use-theme';
import { useProfile } from '@/store/profile';

const modes = [
  { key: 'home', label: 'Home' },
  { key: 'go', label: 'Go' },
] as const;

export default function Feed() {
  const t = useTheme();
  const mode = useProfile((s) => s.mode);
  const setMode = useProfile((s) => s.setMode);
  const classic = t.name === 'classic';

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Image source={require('@/assets/images/mark.png')} style={{ width: 22, height: 22 }} tintColor={t.colors.ink} />
        <Txt variant="heading" style={{ flex: 1 }}>
          Qaren
        </Txt>
        <View style={{ flexDirection: 'row', backgroundColor: t.colors.greige, borderRadius: classic ? 0 : 9, padding: 2 }}>
          {modes.map((m) => (
            <Pressable
              key={m.key}
              accessibilityRole="button"
              accessibilityState={{ selected: mode === m.key }}
              onPress={() => setMode(m.key)}
              style={{ paddingHorizontal: 16, minHeight: 36, justifyContent: 'center', borderRadius: classic ? 0 : 7, backgroundColor: mode === m.key ? t.colors.panel : 'transparent' }}>
              <Txt variant="small" color={t.colors.ink}>
                {m.label}
              </Txt>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={{ gap: 4 }}>
        <Txt variant="display">Good morning,{'\n'}Anonymous.</Txt>
        <Txt variant="small">
          {mode === 'home' ? '14 homes watched · 3 new' : 'You have left the subdivision. Your standards came with you.'}
        </Txt>
      </View>

      {mode === 'home' ? (
        <View style={{ gap: classic ? 0 : 10 }}>
          {sampleReports.map((r) => (
            <ReportCard key={r.id} report={r} />
          ))}
        </View>
      ) : (
        <View style={{ borderWidth: 1.5, borderStyle: 'dashed', borderColor: t.colors.muted, borderRadius: t.radius, padding: 16, gap: 6 }}>
          <Txt variant="heading">No manager has been summoned.</Txt>
          <Txt color={t.colors.muted}>Derek is enjoying a quiet shift. This will not last. Summon arrives in milestone 2.</Txt>
        </View>
      )}
    </Screen>
  );
}
