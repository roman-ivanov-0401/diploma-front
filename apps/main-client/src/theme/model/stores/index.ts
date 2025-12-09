import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ThemeStore } from '../types';

export const useThemeStore = create<ThemeStore>()(
	persist(
		(set) => ({
			darkMode: false,
			toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
		}),
		{ name: 'theme-store' },
	),
);
