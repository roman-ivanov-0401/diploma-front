import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthStore } from './types/AuthStore';

export const useAuthStore = create<AuthStore>()(
	persist(
		(set) => ({
			accessToken: '',
			setAccessToken: (newToken) => set((state) => ({ ...state, accessToken: newToken })),
		}),
		{ name: 'auth-store' },
	),
);
