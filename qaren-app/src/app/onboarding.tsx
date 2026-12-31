import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Txt } from '@/components/txt';
import { BrandPurple, BrandYellow } from '@/constants/theme';
import { useProfile } from '@/store/profile';

const cream = '#FDF5DE';

const cards = [
  {
    eyebrow: 'Welcome to Qaren',
    title: "Now that you have no business of your own, it is time to get involved in everyone else's business!",
    body: 'The anonymous compliance app for homeowners with high standards and a clear view of the street.',
  },
  {
    eyebrow: 'Anonymous: always',
    title: 'No sign-up. No name. No talking to anyone, ever.',
    body: 'They will never know it was you. They will know it was someone. They will think it was Linda.',
  },
  {
    eyebrow: 'Before you begin',
    title: 'Qaren is not a real app.',
    body: 'This is satire. Nothing you do here is sent anywhere, no one is being watched, and the streets, neighbors and managers do not exist.',
  },
];

export default function Onboarding() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const finishOnboarding = useProfile((s) => s.finishOnboarding);
  const finish = () => {
    finishOnboarding();
    router.replace('/');
  };
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const [page, setPage] = useState(0);
  const last = page === cards.length - 1;

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => setPage(Math.round(e.nativeEvent.contentOffset.x / width));
  const next = () => {
    if (last) return finish();
    scroller.current?.scrollTo({ x: (page + 1) * width, animated: true });
    setPage(page + 1);
  };

  return (
    <View style={{ flex: 1, backgroundColor: BrandPurple, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }}>
      <Image source={require('@/assets/images/splash-icon.png')} style={{ width: 96, height: 96, marginLeft: 16 }} accessibilityLabel="Qaren logo" />
      <ScrollView ref={scroller} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScrollEnd} style={{ flex: 1 }} contentContainerStyle={{ alignItems: 'center' }}>
        {cards.map((c) => (
          <View key={c.eyebrow} style={{ width, paddingHorizontal: 24, justifyContent: 'center', gap: 16 }}>
            <Txt variant="label" color={BrandYellow}>
              {c.eyebrow}
            </Txt>
            <Txt variant="display" color={cream}>
              {c.title}
            </Txt>
            <Txt color={cream} style={{ opacity: 0.85 }}>
              {c.body}
            </Txt>
          </View>
        ))}
      </ScrollView>
      <View style={{ paddingHorizontal: 24, gap: 18 }}>
        <View style={{ flexDirection: 'row', gap: 6 }} accessibilityLabel={`Card ${page + 1} of ${cards.length}`}>
          {cards.map((c, i) => (
            <View key={c.eyebrow} style={{ width: i === page ? 22 : 7, height: 7, borderRadius: 4, backgroundColor: i === page ? BrandYellow : '#7A3A79' }} />
          ))}
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={next}
          style={({ pressed }) => ({ minHeight: 52, borderRadius: 999, backgroundColor: BrandYellow, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.75 : 1 })}>
          <Txt variant="bodyBold" color={BrandPurple}>
            {last ? 'Start noticing' : 'Continue'}
          </Txt>
        </Pressable>
      </View>
    </View>
  );
}
