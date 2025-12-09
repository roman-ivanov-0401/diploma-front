'use client';

import { useRouter } from 'next/navigation';
import { handleNoAccountButtonClick } from '../../../navigation/core';
import { AuthWidgetLoginForm, LoginForm } from '@libs/shared';
import { handleLoginFormSubmit } from '../../../auth/core';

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
