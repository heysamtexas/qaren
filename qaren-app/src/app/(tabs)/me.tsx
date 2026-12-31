import { Link } from 'expo-router';
import { Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/txt';
import { useTheme } from '@/hooks/use-theme';
import { useProfile } from '@/store/profile';

export default function Me() {
  const t = useTheme();
  const classicMode = useProfile((s) => s.classicMode);
  const setClassicMode = useProfile((s) => s.setClassicMode);
  const concernScore = useProfile((s) => s.concernScore);
  const reset = useProfile((s) => s.reset);
  const row = { borderTopWidth: 1, borderColor: t.colors.line, paddingVertical: 14, gap: 4 } as const;

  return (
    <Screen>
      <Txt variant="label" color={t.colors.lawn}>
        Member
      </Txt>
      <Txt variant="display">Anonymous</Txt>

      <View>
        <View style={row}>
          <Txt variant="label" color={t.colors.muted}>
            Concern Score
          </Txt>
          <Txt variant="title">{concernScore}</Txt>
          <Txt variant="small">Plan: Concerned. Linda is ahead of you.</Txt>
        </View>

        <View style={[row, { flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt variant="bodyBold">Classic Mode</Txt>
            <Txt variant="small">Too fancy? Large text, blue links, the internet as it was.</Txt>
          </View>
          <Switch
            accessibilityLabel="Classic Mode"
            value={classicMode}
            onValueChange={setClassicMode}
            trackColor={{ true: t.colors.lawn }}
          />
        </View>

        <View style={row}>
          <Link href="/about">
            <Txt variant="link">About Qaren</Txt>
          </Link>
          <Txt variant="small">What this app is, and what it never does.</Txt>
        </View>
      </View>

      <Button kind="ghost" label="Start over from the welcome screens" onPress={reset} />
    </Screen>
  );
}
