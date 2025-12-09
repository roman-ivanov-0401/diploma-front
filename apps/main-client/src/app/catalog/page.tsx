'use client';

import { ReactNode, useEffect, useState } from 'react';

import styles from './page.module.scss';
import { Col, Flex, Row, Tree, TreeDataNode, Image } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import Title from 'antd/es/typography/Title';
import { Service, ServiceCard } from '@libs/shared';
import { useRouter } from 'next/navigation';

const treeData: TreeDataNode[] = [
	{
		title: '3D-печать',
		key: '0-0',
		children: [
			{
				title: 'Прототипирование',
				key: '0-0-0',
				children: [
					{
						title: 'Функциональные прототипы',
						key: '0-0-0-0',
					},
					{
						title: 'Визуальные макеты',
						key: '0-0-0-1',
					},
					{
						title: 'Проверка эргономики изделий',
						key: '0-0-0-2',
					},
				],
			},
			{
				title: 'Конечные изделия',
				key: '0-0-1',
				children: [
					{
						title: 'Готовые потребительские товары (аксессуары, крепления, корпуса)',
						key: '0-0-1-0',
					},
				],
			},
			{
				title: 'Макеты и модели',
				key: '0-0-2',
				children: [
					{
						title: 'Архитектурные макеты',
						key: '0-0-2-0',
					},
					{
						title: 'Учебные и демонстрационные модели',
						key: '0-0-2-1',
					},
				],
			},
		],
	},
	{
		title: 'Кастомизация',
		key: '1-0',
		children: [
			{
				title: 'Наушники',
				key: '1-1',
			},
			{
				title: 'Ноутбуки',
				key: '1-2',
			},
		],
	},
];

const services: Service[] = Array.from({ length: 40 }, (_, i) => i).map((index) => ({
	id: index,
	imageAlt: `image ${index + 1}`,
	imageSrc: '/service.jpg',
	name: 'Модель ' + index + 1,
	price: 3000 + index,
}));

type Resp = {
	records: {
		id: number;
		cover: string;
		name: string;
		price: number;
		isInFavorite: boolean;
	}[];
	total: number;
};

function Page(): ReactNode {
	const [response, setResponse] = useState<Resp>();
	const [categories, setCategories] = useState<TreeDataNode[]>([]);

	const router = useRouter();

	useEffect(() => {
		(async () => {
			const res = await (
				await fetch('http://localhost:3000/catalog?skip=0&take=1000', {
					headers: {},
					method: 'GET',
				})
			).json();

			const c = await (
				await fetch('http://localhost:3000/category/tree', {
					headers: {},
					method: 'GET',
				})
			).json();

			console.log({ res, c });

			setResponse(res);
			setCategories(c);
		})();
	}, []);

	return (
		<Row className={styles['page']}>
			<Col
				span={4}
				className={styles['left-section']}
			>
				<Flex vertical>
					<Title level={2}>Категории</Title>
					<Tree
						showLine
						switcherIcon={<DownOutlined />}
						defaultExpandedKeys={['0-0-0']}
						treeData={treeData}
						className={styles['category-tree']}
					/>
				</Flex>
			</Col>
			<Col
				span={20}
				style={{ paddingTop: 128 }}
			>
				<Flex vertical>
					<Title style={{ alignSelf: 'center', fontSize: 64, textAlign: 'center' }}>
						Хотите оформить индивидуальный заказ?
						<br /> Выберите услугу:
					</Title>
					<Flex className={styles['service-options']}>
						<Flex
							className={`${styles['service-option']} ${styles['service-option__3d']}`}
							onClick={() => router.push('my-order')}
						>
							<div
								className={`${styles['service-option__background']} ${styles['service-option__background-blue']}`}
							/>

							<Title level={1}>3D-печать</Title>
						</Flex>
						<Flex
							className={`${styles['service-option']} ${styles['service-option__customization']}`}
							onClick={() => router.push('my-order')}
						>
							<div
								className={`${styles['service-option__background']} ${styles['service-option__background-pink']}`}
							/>

							<Title level={1}>
								Кастомизация
								<br /> устройств
							</Title>
						</Flex>
					</Flex>
					<Title style={{ fontSize: 48 }}>...Или выберите что-то из готового:</Title>
				</Flex>
				<Row gutter={[16, 16]}>
					{services.map((service) => (
						<Col
							key={service.id}
							span={6}
						>
							<ServiceCard {...service} />
						</Col>
					))}
				</Row>
			</Col>
		</Row>
	);
}

export default Page;
