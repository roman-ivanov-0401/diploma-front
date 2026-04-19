'use client';

import { LogoutOutlined, MenuOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons';
import { Button, Drawer, Flex, Image, Menu, Typography } from 'antd';
import { Header } from 'antd/es/layout/layout';
import { ItemType, MenuItemType } from 'antd/es/menu/interface';
import { useCallback, useState } from 'react';
import styles from './index.module.scss';
import darkStyles from './indexDark.module.scss';

import Logo from './logo.png';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../theme';
import { useAuthStore } from '../../../auth/model/store';
import { handleAdminLogout } from '../../../auth/adminLogoutHandler';

export const MainHeader = () => {
	const { darkMode, toggleDarkMode } = useThemeStore();

	const router = useRouter();
	const accessToken = useAuthStore((s) => s.accessToken);
	const userEmail = useAuthStore((s) => s.user?.email);
	const [drawerOpen, setDrawerOpen] = useState(false);

	const closeDrawer = useCallback(() => setDrawerOpen(false), []);

	const menuItems: ItemType<MenuItemType>[] = [
		{
			key: 'gallery',
			label: 'Панель модератора',
			onClick: () => {
				closeDrawer();
				router.push('/moderator-panel/devices');
			},
		},
		{
			key: 'catalog',
			label: 'Панель администратора',
			onClick: () => {
				closeDrawer();
				router.push('/administrator-panel/users');
			},
		},
		{
			key: 'cabinet',
			label: 'Панель владельца',
			onClick: () => {
				closeDrawer();
				router.push('/owner-panel/administrators');
			},
		},
	];

	const finalStyles = darkMode ? darkStyles : styles;
	const menuBg = darkMode ? '#000' : '#fff';

	return (
		<Header className={finalStyles['header']}>
			<Flex
				align="center"
				justify="space-between"
				className={finalStyles['headerRow']}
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
					className={finalStyles['headerActions']}
				>
					<div className={finalStyles['desktopNav']}>
						{userEmail ? (
							<Typography.Text
								type="secondary"
								style={{ maxWidth: 200 }}
								ellipsis
							>
								{userEmail}
							</Typography.Text>
						) : null}
						<Menu
							mode="horizontal"
							defaultSelectedKeys={['2']}
							items={menuItems}
							style={{ flex: 1, minWidth: 0, background: menuBg, border: 'none' }}
						/>
						<Button
							type="text"
							shape="circle"
							icon={darkMode ? <MoonOutlined /> : <SunOutlined />}
							onClick={toggleDarkMode}
							aria-label={darkMode ? 'Тёмная тема' : 'Светлая тема'}
						/>
					</div>

					<Button
						type="text"
						shape="circle"
						className={finalStyles['burgerToggle']}
						icon={<MenuOutlined />}
						onClick={() => setDrawerOpen(true)}
						aria-label="Открыть меню"
						aria-expanded={drawerOpen}
						aria-controls="admin-header-nav-drawer"
					/>

					{accessToken ? (
						<Button
							type="text"
							shape="circle"
							icon={<LogoutOutlined />}
							onClick={() => void handleAdminLogout()}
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

			<Drawer
				id="admin-header-nav-drawer"
				title="Навигация"
				placement="right"
				width={280}
				onClose={closeDrawer}
				open={drawerOpen}
				styles={{ body: { paddingTop: 8 } }}
			>
				<Flex
					vertical
					gap={16}
				>
					{userEmail ? (
						<Typography.Text type="secondary">{userEmail}</Typography.Text>
					) : null}
					<Menu
						mode="vertical"
						items={menuItems}
						style={{ border: 'none', background: 'transparent' }}
					/>
					<Button
						block
						icon={darkMode ? <MoonOutlined /> : <SunOutlined />}
						onClick={toggleDarkMode}
					>
						{darkMode ? 'Тёмная тема' : 'Светлая тема'}
					</Button>
				</Flex>
			</Drawer>
		</Header>
	);
};
