'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuthStore } from '../model/store';

/** Waits for persist rehydration before enforcing auth (avoids false redirects on full page load). */
export const useAuthRequired = () => {
	const router = useRouter();
	const accessToken = useAuthStore((s) => s.accessToken);
	const [ready, setReady] = useState(false);

	useEffect(() => {
		if (useAuthStore.persist.hasHydrated()) {
			setReady(true);
			return;
		}
		useAuthStore.persist.onFinishHydration(() => setReady(true));
	}, []);

	useEffect(() => {
		if (!ready) {
			return;
		}
		if (!accessToken) {
			router.replace('/auth/login');
		}
	}, [ready, accessToken, router]);
};
