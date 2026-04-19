'use client';

import { AntdRegistry } from '@ant-design/nextjs-registry';

import styles from './layout.module.scss';
import './global.css';
import { ConfigProvider, Layout } from 'antd';
import { appTheme, appThemeDark } from '@libs/shared/theme-config';

import { MainFooter, MainHeader } from '../navigation';
import { Content } from 'antd/es/layout/layout';
import { useThemeStore } from '../theme';
import { AuthSessionProvider } from '../auth/view/AuthSessionProvider';
import { GatewayErrorNotificationsSetup } from '@libs/shared';

import '@ant-design/v5-patch-for-react-19';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }: { children: React.ReactNode }) {
	const { darkMode } = useThemeStore();

	const pathname = usePathname();

	return (
		<html>
			<body
				cz-shortcut-listen="true"
				className={styles['root-layout']}
			>
				<AntdRegistry>
					<ConfigProvider theme={darkMode ? appThemeDark : appTheme}>
						<GatewayErrorNotificationsSetup />
						<AuthSessionProvider>
							<Layout>
								{!pathname.includes('auth') && <MainHeader />}
								<Content className={styles['content']}>{children}</Content>
								{!pathname.includes('auth') && <MainFooter />}
							</Layout>
						</AuthSessionProvider>
					</ConfigProvider>
				</AntdRegistry>
			</body>
		</html>
	);
}
