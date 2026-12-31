import { Redirect } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { useProfile } from '@/store/profile';

export default function TabsLayout() {
  const onboarded = useProfile((s) => s.onboarded);
  // First launch, and "Start over" in Me, both land on the welcome cards.
  if (!onboarded) return <Redirect href="/onboarding" />;
  return <AppTabs />;
}
