'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '../model/store';

export const useAuthRequired = () => {
	const router = useRouter();
	const accessToken = useAuthStore();
	if (!accessToken) {
		router.push('/auth/login');
	}
};
