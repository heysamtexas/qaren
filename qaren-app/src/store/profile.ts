import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/** Everything the app remembers. It is stored on this device and nowhere else (SPEC section 2). */
interface ProfileState {
  onboarded: boolean;
  classicMode: boolean;
  mode: 'home' | 'go';
  concernScore: number;
  seed: number;
  finishOnboarding: () => void;
  setClassicMode: (on: boolean) => void;
  setMode: (mode: 'home' | 'go') => void;
  reset: () => void;
}

const initial = {
  onboarded: false,
  classicMode: false,
  mode: 'home' as const,
  concernScore: 0,
  seed: Math.floor(Math.random() * 1e9),
};

export const useProfile = create<ProfileState>()(
  persist(
    (set) => ({
      ...initial,
      finishOnboarding: () => set({ onboarded: true }),
      setClassicMode: (classicMode) => set({ classicMode }),
      setMode: (mode) => set({ mode }),
      reset: () => set({ ...initial, seed: Math.floor(Math.random() * 1e9) }),
    }),
    { name: 'qaren-profile-v1', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
