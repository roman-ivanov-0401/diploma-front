'use client';

import type { LoginForm } from '@libs/shared/auth-forms';
import { AuthWidgetLoginForm } from '@libs/shared';
import { useRouter } from 'next/navigation';
import { handleAdminLoginFormSubmit } from '../../../auth/adminLoginHandler';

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
