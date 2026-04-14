import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthStore } from './types/AuthStore';

export const useAuthStore = create<AuthStore>()(
	persist(
		(set) => ({
			accessToken: '',
			user: null,
			setAccessToken: (newToken) => set({ accessToken: newToken }),
			setUser: (user) => set({ user }),
			clearSession: () => set({ accessToken: '', user: null }),
		}),
		{
			name: 'admin-auth-store',
			partialize: (state) => ({ accessToken: state.accessToken }),
		},
	),
);
