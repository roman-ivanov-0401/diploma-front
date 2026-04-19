'use client';

import { PropsWithChildren, useEffect } from 'react';
import { useAuthStore } from '../model/store';
import { runAuthSessionBootstrap } from '../runSessionBootstrap';

export const AuthSessionProvider = (props: PropsWithChildren) => {
	const { children } = props;

	useEffect(() => {
		if (useAuthStore.persist.hasHydrated()) {
			void runAuthSessionBootstrap();
			return;
		}
		return useAuthStore.persist.onFinishHydration(() => {
			void runAuthSessionBootstrap();
		});
	}, []);

	return children;
};
