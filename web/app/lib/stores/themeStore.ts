'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: true, // Default to dark mode
      toggleTheme: () =>
        set((state) => {
          const newTheme = !state.isDark;
          if (typeof window !== 'undefined') {
            document.documentElement.classList.toggle('dark', newTheme);
          }
          return { isDark: newTheme };
        }),
      setTheme: (isDark) =>
        set(() => {
          if (typeof window !== 'undefined') {
            document.documentElement.classList.toggle('dark', isDark);
          }
          return { isDark };
        }),
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => 
        typeof window !== 'undefined' ? localStorage : undefined as any
      ),
      onRehydrateStorage: () => (state) => {
        // Apply theme on page load
        if (state && typeof window !== 'undefined') {
          document.documentElement.classList.toggle('dark', state.isDark);
        }
      },
    }
  )
);
