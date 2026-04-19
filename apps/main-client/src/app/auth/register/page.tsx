'use client';

import type { RegisterForm } from '@libs/shared/auth-forms';
import { AuthWidgetRegisterForm } from '@libs/shared';
import { handleAlreadyHaveAnAccount } from '../../../navigation/core';
import { useRouter } from 'next/navigation';
import { handleRegisterFormSubmit } from '../../../auth/credentialFormHandlers';

const RegisterPage = () => {
	const router = useRouter();

	const registerFormSubmitHandler = async (fields: RegisterForm) => {
		await handleRegisterFormSubmit(fields);
		router.push('/');
	};

	return (
		<AuthWidgetRegisterForm
			onAlreadyHaveAnAccount={handleAlreadyHaveAnAccount(router)}
			onRegisterFormSubmit={registerFormSubmitHandler}
		/>
	);
};

export default RegisterPage;
