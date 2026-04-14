'use client';

import {
	LoginForm,
	authGatewayGetMe,
	authGatewayLogin,
	authGatewayLogout,
	bootstrapAuthSession,
} from '@libs/shared';
import { useAuthStore } from '../model/store';

export const runAuthSessionBootstrap = () =>
	bootstrapAuthSession({
		getAccessToken: () => useAuthStore.getState().accessToken,
		setAccessToken: (t) => useAuthStore.getState().setAccessToken(t),
		setUser: (u) => useAuthStore.getState().setUser(u),
		clearSession: () => useAuthStore.getState().clearSession(),
	});

export const handleAdminLoginFormSubmit = async (fields: LoginForm) => {
	const token = await authGatewayLogin(fields);
	useAuthStore.getState().setAccessToken(token);
	const user = await authGatewayGetMe(token);
	useAuthStore.getState().setUser(user);
};

export const handleAdminLogout = async () => {
	const token = useAuthStore.getState().accessToken;
	if (token) {
		try {
			await authGatewayLogout(token);
		} catch {
			// ignore
		}
	}
	useAuthStore.getState().clearSession();
};
