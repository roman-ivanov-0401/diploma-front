'use client';

import { Flex, Menu, MenuProps } from 'antd';
import { PropsWithChildren } from 'react';

import styles from './layout.module.scss';
import { useRouter } from 'next/navigation';
import { useAuthRequired } from '../../auth/view/authRequired.hook';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
	{
		key: '/services',
		label: 'Услуги',
	},
	{
		key: '/orders',
		label: 'Заказы',
	},
	{
		key: '/categories',
		label: 'Категории',
	},
	{
		key: '/fill-types',
		label: 'Виды заполнения',
	},
	{
		key: '/devices',
		label: 'Устройства',
	},
	{
		key: '/materials',
		label: 'Мателиалы',
	},
];

const Layout = ({ children }: PropsWithChildren) => {
	const router = useRouter();
	useAuthRequired();

	const handleMenuItemButtonClick = (path: string) => {
		router.push('/moderator-panel' + path);
	};

	return (
		<Flex className={styles['layout']}>
			<Menu
				style={{ width: 256 }}
				mode="vertical"
				items={items}
				className={styles['menu']}
				onClick={(info) => handleMenuItemButtonClick(info.key)}
			/>
			{children}
		</Flex>
	);
};

export default Layout;
