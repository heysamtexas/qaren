import { useSyncExternalStore } from 'react';

import { useProfile } from '@/store/profile';

/** True once the saved profile has been read from storage. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    (onChange) => useProfile.persist.onFinishHydration(onChange),
    () => useProfile.persist.hasHydrated(),
    () => false,
  );
}
