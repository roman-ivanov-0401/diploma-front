'use client';

import { LogoutOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons';
import { Button, Flex, Menu, Image } from 'antd';
import { Header } from 'antd/es/layout/layout';
import { ItemType, MenuItemType } from 'antd/es/menu/interface';
import styles from './index.module.scss';
import darkStyles from './indexDark.module.scss';

import Logo from './logo.png';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../theme';

export const MainHeader = () => {
	// temp
	const { darkMode, toggleDarkMode } = useThemeStore();

	const router = useRouter();

	const menuItems: ItemType<MenuItemType>[] = [
		{
			key: 'gallery',
			label: 'Панель модератора',
			onClick: () => router.push('/moderator-panel/devices'),
		},
		{
			key: 'catalog',
			label: 'Панель администратора',
			onClick: () => router.push('/administrator-panel/users'),
		},
		{
			key: 'cabinet',
			label: 'Панель владельца',
			onClick: () => router.push('/owner-panel/administrators'),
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
					<Button
						type="text"
						shape="circle"
						icon={<LogoutOutlined />}
					/>
				</Flex>
			</Flex>
		</Header>
	);
};
