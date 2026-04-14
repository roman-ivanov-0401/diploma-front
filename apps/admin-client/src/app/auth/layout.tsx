'use client';

import { PropsWithChildren } from 'react';

export default function AuthLayout(props: PropsWithChildren) {
	const { children } = props;
	return <div style={{ maxWidth: 480, margin: '48px auto', padding: 16 }}>{children}</div>;
}
