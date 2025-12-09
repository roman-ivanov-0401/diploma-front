import { AuthWidgetLayout } from '@libs/shared/server';
import { PropsWithChildren } from 'react';

const AuthLayout = ({ children }: PropsWithChildren) => {
	return <AuthWidgetLayout>{children}</AuthWidgetLayout>;
};

export default AuthLayout;
