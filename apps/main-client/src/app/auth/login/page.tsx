'use client';

import { useRouter } from 'next/navigation';
import { handleNoAccountButtonClick } from '../../../navigation/core';
import type { LoginForm } from '@libs/shared/auth-forms';
import { AuthWidgetLoginForm } from '@libs/shared';
import { handleLoginFormSubmit } from '../../../auth/credentialFormHandlers';

const LoginPage = () => {
	const router = useRouter();

	const formSubmitHandler = async (fields: LoginForm) => {
		await handleLoginFormSubmit(fields);
		router.push('/');
	};

	return (
		<AuthWidgetLoginForm
			onNoAccountClick={handleNoAccountButtonClick(router)}
			onFormSubmit={formSubmitHandler}
		/>
	);
};

export default LoginPage;
