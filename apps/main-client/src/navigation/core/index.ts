import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export const handleNoAccountButtonClick = (router: AppRouterInstance) => () => {
	router.push('/auth/register');
};

export const handleAlreadyHaveAnAccount = (router: AppRouterInstance) => () => {
	router.push('/auth/login');
};
