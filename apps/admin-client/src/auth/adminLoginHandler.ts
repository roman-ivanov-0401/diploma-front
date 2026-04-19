'use client';

import type { LoginForm } from '@libs/shared/auth-forms';
import { authGatewayGetMe, authGatewayLogin } from '@libs/shared/auth-gateway';
import { useAuthStore } from './model/store';

export const handleAdminLoginFormSubmit = async (fields: LoginForm) => {
	const token = await authGatewayLogin(fields);
	useAuthStore.getState().setAccessToken(token);
	const user = await authGatewayGetMe(token);
	useAuthStore.getState().setUser(user);
};
