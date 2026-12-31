import { Text, type TextProps, type TextStyle } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'bodyBold' | 'small' | 'label' | 'link';

const sizes: Record<Variant, [fontSize: number, lineHeight: number]> = {
  display: [34, 37],
  title: [26, 29],
  heading: [18, 22],
  body: [16, 23],
  bodyBold: [16, 23],
  small: [13.5, 18],
  label: [11.5, 15],
  link: [16, 23],
};

export type TxtProps = TextProps & { variant?: Variant; color?: string; postTitle?: boolean };

/** All text goes through here so Classic Mode can swap the face, size and link style in one place. */
export function Txt({ variant = 'body', color, postTitle, style, ...rest }: TxtProps) {
  const t = useTheme();
  const [size, line] = sizes[variant];
  const family: Record<Variant, string | undefined> = {
    display: t.fonts.display,
    title: t.fonts.display,
    heading: t.fonts.heading,
    body: t.fonts.body,
    bodyBold: t.fonts.bodyBold,
    small: t.fonts.body,
    label: t.fonts.mono,
    link: t.fonts.bodyBold,
  };
  const classic = t.name === 'classic';
  const base: TextStyle = {
    fontFamily: family[variant],
    fontSize: size * t.scale,
    lineHeight: line * t.scale,
    color: color ?? (postTitle && classic ? t.colors.link : variant === 'link' ? t.colors.link : variant === 'small' ? t.colors.muted : t.colors.ink),
    letterSpacing: classic ? 0 : variant === 'display' || variant === 'title' ? -0.8 : variant === 'label' ? 0.8 : 0,
    fontWeight: classic && (variant === 'display' || variant === 'title' || variant === 'heading' || variant === 'bodyBold') ? '700' : undefined,
    textTransform: variant === 'label' || (postTitle && t.capsTitles) ? 'uppercase' : undefined,
    textDecorationLine: (variant === 'link' || postTitle) && t.underlineLinks ? 'underline' : undefined,
  };
  return <Text style={[base, style]} {...rest} />;
}
