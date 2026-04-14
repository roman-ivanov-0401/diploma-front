'use client';

import {
	LoginForm,
	RegisterForm,
	authGatewayGetMe,
	authGatewayLogin,
	authGatewayLogout,
	authGatewayRegister,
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

export const handleLoginFormSubmit = async (fields: LoginForm) => {
	const token = await authGatewayLogin(fields);
	useAuthStore.getState().setAccessToken(token);
	const user = await authGatewayGetMe(token);
	useAuthStore.getState().setUser(user);
};

export const handleRegisterFormSubmit = async (fields: RegisterForm) => {
	const token = await authGatewayRegister(fields);
	useAuthStore.getState().setAccessToken(token);
	const user = await authGatewayGetMe(token);
	useAuthStore.getState().setUser(user);
};

export const handleLogout = async () => {
	const token = useAuthStore.getState().accessToken;
	if (token) {
		try {
			await authGatewayLogout(token);
		} catch {
			// Still clear local session if gateway is down.
		}
	}
	useAuthStore.getState().clearSession();
};
