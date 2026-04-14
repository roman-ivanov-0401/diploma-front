'use client';

import { AuthWidgetLoginForm, LoginForm } from '@libs/shared';
import { useRouter } from 'next/navigation';
import { handleAdminLoginFormSubmit } from '../../../auth/core';

const AdminLoginPage = () => {
	const router = useRouter();

	const onSubmit = async (fields: LoginForm) => {
		await handleAdminLoginFormSubmit(fields);
		router.replace('/moderator-panel/devices');
	};

	return (
		<AuthWidgetLoginForm
			onNoAccountClick={() => router.replace('/')}
			onFormSubmit={onSubmit}
		/>
	);
};

export default AdminLoginPage;
