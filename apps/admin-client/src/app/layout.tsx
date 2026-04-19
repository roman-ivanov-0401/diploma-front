'use client';

import './global.css';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, Layout } from 'antd';
import { Content } from 'antd/es/layout/layout';
import { MainHeader } from '../navigation/view/Header';
import { useThemeStore } from '../theme';
import { AuthSessionProvider } from '../auth/view/AuthSessionProvider';
import { GatewayErrorNotificationsSetup } from '@libs/shared';

import styles from './layout.module.scss';
import { appTheme, appThemeDark } from '@libs/shared/theme-config';

import ruRU from 'antd/locale/ru_RU';

import '@ant-design/v5-patch-for-react-19';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }: { children: React.ReactNode }) {
	const { darkMode } = useThemeStore();
	const pathname = usePathname();
	const hideChrome = pathname.startsWith('/auth');

	return (
		<html lang="en">
			<body cz-shortcut-listen="true">
				<AntdRegistry>
					<ConfigProvider
						theme={darkMode ? appThemeDark : appTheme}
						locale={ruRU}
					>
						<GatewayErrorNotificationsSetup />
						<AuthSessionProvider>
							<Layout>
								{!hideChrome && <MainHeader />}
								<Content className={styles['content']}>{children}</Content>
							</Layout>
						</AuthSessionProvider>
					</ConfigProvider>
				</AntdRegistry>
			</body>
		</html>
	);
}
