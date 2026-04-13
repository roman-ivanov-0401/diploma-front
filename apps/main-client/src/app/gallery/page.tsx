'use client';
import { Order, OrderCard, SearchAndFiltersWidget } from '@libs/shared';
import { Col, Flex, Row } from 'antd';
import { ReactNode, useEffect, useState } from 'react';

import { useThemeStore } from '../../theme';

import styles from './page.module.scss';
import { useRouter } from 'next/navigation';

// const filters: Filter[] = [
// 	{
// 		name: 'test filter',
// 		type: 'number',
// 	},
// 	{
// 		name: 'test filter2',
// 		type: 'string',
// 	},
// 	{
// 		name: 'test filter3',
// 		type: 'select',
// 	},
// ];

const images = [
	'/mock3d1.webp',
	'/mock3d2.webp',
	'/mock3d3.jpg',
	'/mock3d4.jpg',
	'/mock3d5.jpg',
	'/mock3d6.jpg',
	'/mock3d7.webp',
	'/mock3d8.jpg',
	'/mock3d9.jpg',
	'/mock3d10.png',
	'/mock3d11.webp',
	'/mock3d12.jpg',
];

const orders: Order[] = images.map((image, index) => ({
	id: index,
	cover: image,
	name: `order ${index + 1}`,
}));

type Resp = {
	records: {
		id: number;
		cover: string;
		name: string;
		isInFavorite: boolean;
	}[];
	total: number;
};

function Page(): ReactNode {
	const { darkMode } = useThemeStore();

	const [, setResponse] = useState<Resp>();
	const [ordersState, setOrdersState] = useState<Order[]>(orders);

	const router = useRouter();

	useEffect(() => {
		(async () => {
			const res = await (
				await fetch('http://localhost:3000/gallery?skip=0&take=1000', {
					headers: {},
					method: 'GET',
				})
			).json();

			setResponse(res);
		})();
	}, []);

	const handleSearchChange = (newValue: string) => {
		setOrdersState(orders.filter((order) => order.name.toLowerCase().includes(newValue.toLowerCase())));
	};

	return (
		<Flex
			vertical
			gap={16}
			className={styles['page']}
		>
			<SearchAndFiltersWidget onClick={handleSearchChange} />
			<Row
				gutter={[16, 16]}
				style={{ paddingBottom: 16 }}
			>
				{ordersState.map((order) => (
					<Col
						span={6}
						key={order.id}
						onClick={() => router.push('/gallery/' + String(order.id))}
					>
						<OrderCard
							name={order.name}
							src={order.cover}
							isDark={darkMode}
						/>
					</Col>
				))}
			</Row>
		</Flex>
	);
}

export default Page;
