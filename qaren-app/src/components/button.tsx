import { Pressable, type PressableProps } from 'react-native';

import { Txt } from '@/components/txt';
import { useTheme } from '@/hooks/use-theme';

type Kind = 'primary' | 'loud' | 'ghost';

export function Button({ label, kind = 'primary', ...rest }: PressableProps & { label: string; kind?: Kind }) {
  const t = useTheme();
  const classic = t.name === 'classic';
  const bg = classic ? '#E4E4E4' : kind === 'loud' ? t.colors.cite : kind === 'ghost' ? 'transparent' : t.colors.ink;
  const fg = classic ? '#000000' : kind === 'loud' ? t.colors.onCite : kind === 'ghost' ? t.colors.ink : t.colors.paper;
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => ({
        minHeight: 48,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: classic ? 3 : 999,
        backgroundColor: bg,
        borderWidth: classic ? 2 : kind === 'ghost' ? 1.5 : 0,
        borderColor: classic ? '#999999' : t.colors.ink,
        opacity: pressed ? 0.7 : 1,
      })}
      {...rest}>
      <Txt variant="bodyBold" color={fg}>
        {label}
      </Txt>
    </Pressable>
  );
}
