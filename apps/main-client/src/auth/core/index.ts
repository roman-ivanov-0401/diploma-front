'use client';

import { LoginForm, RegisterForm } from '@libs/shared';
import { useAuthStore } from '../model/store';

export const handleLoginFormSubmit = async (fields: LoginForm) => {
	const body = JSON.stringify(fields);

	const token = await (
		await fetch('http://localhost:3000' + '/auth/login', {
			method: 'POST',
			body,
			headers: {
				Accept: 'application/json',
				'Content-type': 'application/json; charset=UTF-8',
			},
		})
	).text();

	useAuthStore.getState().setAccessToken(token);
};

export const handleRegisterFormSubmit = async (fields: RegisterForm) => {
	const body = JSON.stringify(fields);

	const token = await (
		await fetch('http://localhost:3000' + '/auth/register', {
			method: 'POST',
			body,
			headers: {
				Accept: 'application/json',
				'Content-type': 'application/json; charset=UTF-8',
			},
		})
	).text();

	useAuthStore.getState().setAccessToken(token);
};
