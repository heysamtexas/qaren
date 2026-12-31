import { View } from 'react-native';

import { Txt } from '@/components/txt';
import type { SampleReport } from '@/content/sample-reports';
import { useTheme } from '@/hooks/use-theme';

export function ReportCard({ report }: { report: SampleReport }) {
  const t = useTheme();
  const classic = t.name === 'classic';
  return (
    <View
      style={{
        backgroundColor: t.colors.panel,
        borderRadius: t.radius,
        padding: classic ? 0 : 14,
        paddingVertical: 12,
        gap: 4,
        borderWidth: classic ? 0 : 0.5,
        borderBottomWidth: classic ? 1 : 0.5,
        borderColor: t.colors.line,
      }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <Txt variant="heading" postTitle style={{ flex: 1 }}>
          {report.title}
        </Txt>
        <Txt variant="small">{report.age}</Txt>
      </View>
      <Txt>{report.body}</Txt>
      <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
        <Txt variant="label" color={t.colors.muted}>
          {report.street}
        </Txt>
        <Txt variant="label" color={report.hot ? '#A33708' : t.colors.lawn}>
          {report.status}
        </Txt>
      </View>
    </View>
  );
}
