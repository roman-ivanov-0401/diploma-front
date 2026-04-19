'use client';

import { authGatewayLogout } from '@libs/shared/auth-gateway';
import { useAuthStore } from './model/store';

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
