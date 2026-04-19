'use client';

import { bootstrapAuthSession } from '@libs/shared/session-bootstrap';
import { useAuthStore } from './model/store';

export const runAuthSessionBootstrap = () =>
	bootstrapAuthSession({
		getAccessToken: () => useAuthStore.getState().accessToken,
		setAccessToken: (t) => useAuthStore.getState().setAccessToken(t),
		setUser: (u) => useAuthStore.getState().setUser(u),
		clearSession: () => useAuthStore.getState().clearSession(),
	});
