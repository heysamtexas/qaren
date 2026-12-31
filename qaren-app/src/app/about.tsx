import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/button';
import { Txt } from '@/components/txt';
import { useTheme } from '@/hooks/use-theme';

const rules = [
  ['Nothing leaves this phone.', 'There is no server, no account and no sync.'],
  ['No real targets.', 'Every street, neighbor, store and manager is made up.'],
  ['No real capture.', 'The camera shows a preview and saves nothing. The microphone is never opened.'],
  ['No real contact.', 'Summon does not call, text or notify anyone. Derek does not exist.'],
  ['The joke is on the user.', 'Neighbors and staff are kind and competent. The reporter is always wrong.'],
  ['It says it is satire.', 'Here, at first launch and on the store listing.'],
];

export default function About() {
  const t = useTheme();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: t.colors.paper }} contentContainerStyle={{ padding: 22, paddingBottom: 48, gap: 16 }}>
      <Txt variant="label" color={t.colors.lawn}>
        About
      </Txt>
      <Txt variant="display">Qaren is not a real app.</Txt>
      <Txt color={t.colors.muted}>
        It is a parody of neighborhood reporting apps. If you are curious about something your neighbors are doing, the fastest known
        method is still to ask them.
      </Txt>
      <View>
        {rules.map(([title, body]) => (
          <View key={title} style={{ borderTopWidth: 1, borderColor: t.colors.line, paddingVertical: 12, gap: 2 }}>
            <Txt variant="bodyBold">{title}</Txt>
            <Txt variant="small">{body}</Txt>
          </View>
        ))}
      </View>
      <Txt variant="small">Qaren is not responsible for being right.</Txt>
      <Button label="Close" onPress={() => router.back()} />
    </ScrollView>
  );
}
