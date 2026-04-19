'use client';

import type { LoginForm, RegisterForm } from '@libs/shared/auth-forms';
import {
	authGatewayGetMe,
	authGatewayLogin,
	authGatewayRegister,
} from '@libs/shared/auth-gateway';
import { useAuthStore } from './model/store';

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
