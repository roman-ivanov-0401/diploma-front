'use client';

import { LogoutOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons';
import { Button, Flex, Menu, Image } from 'antd';
import { Header } from 'antd/es/layout/layout';
import { ItemType, MenuItemType } from 'antd/es/menu/interface';
import styles from './index.module.scss';
import darkStyles from './indexDark.module.scss';
import { useThemeStore } from '../../../theme';

import Logo from './logo.png';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../../auth/model/store';
import { handleLogout } from '../../../auth/core';

export const MainHeader = () => {
	// temp
	const { darkMode, toggleDarkMode } = useThemeStore();

	const router = useRouter();
	const accessToken = useAuthStore((s) => s.accessToken);

	const menuItems: ItemType<MenuItemType>[] = [
		{
			key: 'gallery',
			label: 'Галерея работ',
			onClick: () => router.push('/gallery'),
		},
		{
			key: 'catalog',
			label: 'Каталог',
			onClick: () => router.push('/catalog'),
		},
		{
			key: 'cabinet',
			label: 'Личный кабинет',
			onClick: () => router.push('/cabinet'),
		},
		{
			key: 'order',
			label: 'Заказ',
			onClick: () => router.push('/my-order'),
		},
	];

	const finalStyles = darkMode ? darkStyles : styles;

	return (
		<Header className={finalStyles['header']}>
			<Flex
				align="center"
				justify="space-between"
			>
				<Image
					wrapperClassName={finalStyles['logo']}
					src={Logo.src}
					alt="Logo"
					width={128}
					height={64}
					preview={false}
					onClick={() => router.push('/')}
				/>

				<Flex
					align="center"
					gap={8}
				>
					<Menu
						mode="horizontal"
						defaultSelectedKeys={['2']}
						items={menuItems}
						style={{ flex: 1, minWidth: 0, background: darkMode ? '#000' : '#fff' }}
					/>
					<Button
						type="text"
						shape="circle"
						icon={darkMode ? <MoonOutlined /> : <SunOutlined />}
						onClick={toggleDarkMode}
					/>
					{accessToken ? (
						<Button
							type="text"
							shape="circle"
							icon={<LogoutOutlined />}
							onClick={() => void handleLogout()}
							aria-label="Выйти"
						/>
					) : (
						<Button
							type="primary"
							onClick={() => router.push('/auth/login')}
						>
							Войти
						</Button>
					)}
				</Flex>
			</Flex>
		</Header>
	);
};
