'use client';

import { authGatewayLogout } from '@libs/shared/auth-gateway';
import { useAuthStore } from './model/store';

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
