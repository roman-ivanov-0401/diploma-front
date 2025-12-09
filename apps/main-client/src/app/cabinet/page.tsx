'use client';

import { ReactNode, useEffect, useState } from 'react';

import styles from './page.module.scss';
import { Avatar, Card, Col, Divider, Flex, Radio, Row, StepProps, Steps } from 'antd';
import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import { DeliveryPoint, Order, OrderCard, Service, ServiceCard } from '@libs/shared';
import { TruckOutlined } from '@ant-design/icons';

import dayjs from 'dayjs';
import { useThemeStore } from '../../theme';

const deliveryPoints: DeliveryPoint[] = Array.from({ length: 4 }, (_, i) => i).map((index) => ({
	id: index,
	address: `г. Москва, ул. Пушкина, д. ${index + 1}`,
	date: dayjs(),
}));

const orderHistory: StepProps[] = Array.from({ length: 5 }, (_, i) => i).map((index) => ({
	title: (
		<Text style={{ fontSize: 24, fontWeight: 500 }}>
			Заказ №{index + 1} <Text type="secondary">(от {dayjs().format('DD.MM.YYYY HH:mm:ss')})</Text>
		</Text>
	),
	description:
		'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, nostrum magnam, aperiam voluptatibus eaque officia obcaecati qui laborum error nesciunt sapiente consequatur consequuntur, illum inventore ex tempore nobis dolores distinctio?',
}));

const services: Service[] = Array.from({ length: 5 }, (_, i) => i).map((index) => ({
	id: index,
	imageAlt: `image ${index + 1}`,
	imageSrc: '/service.jpg',
	name: 'Модель ' + index + 1,
	price: 3000 + index,
}));

const orders: Order[] = Array.from({ length: 5 }, (_, i) => i).map((index) => ({
	id: index,
	cover: '/3d.jpeg',
	name: `order ${index + 1}`,
}));

type Resp = {
	fullname: string;
	avatar: string;
	cover: string;
	email: string;
	phone: string;
	deliveryPoints: {
		id: number;
		address: string;
		date: string; // ISO
	}[];
	ordersHistory: {
		id: number;
		name: string;
		date: string; // ISO
		description: string;
	}[];
	favorites: {
		orders: {
			id: number;
			cover: string;
			name: string;
			isLiked: boolean;
		}[];
		services: {
			id: number;
			imageSrc: string;
			name: string;
			price: number;
			isLiked: boolean;
		}[];
	};
};

function Page(): ReactNode {
	const { darkMode } = useThemeStore();

	const [response, setResponse] = useState<Resp>();

	useEffect(() => {
		(async () => {
			const res = await (
				await fetch('http://localhost:3000/cabinet', {
					headers: {},
					method: 'GET',
				})
			).json();

			setResponse(res);
		})();
	}, []);

	return (
		<div className={styles['page']}>
			<Flex vertical>
				<div
					style={{
						position: 'relative',
						backgroundImage: 'url("/cabinetCover.jpg")',
						backgroundSize: 'cover',
						height: 300,
						marginBottom: 128,
					}}
				>
					<Avatar
						style={{ position: 'absolute', bottom: -128, left: 64 }}
						src="/avatar.avif"
						size={256}
					/>
				</div>
				<Row>
					<Col
						span={18}
						style={{ padding: '0 16px' }}
					>
						<Title
							level={1}
							style={{ marginLeft: 32, fontSize: 48 }}
						>
							Иванов Иван
						</Title>
						<Flex
							vertical
							gap={16}
						>
							<Title level={2}>История заказов</Title>
							<Steps
								progressDot
								current={1}
								direction="vertical"
								items={orderHistory}
							/>
							<Title level={2}>Избранные услуги</Title>
							<Row gutter={[8, 8]}>
								{services.map((service) => (
									<Col
										key={service.id}
										span={8}
									>
										<ServiceCard {...service} />
									</Col>
								))}
							</Row>
							<Title level={2}>Избранные заказы</Title>
							<Row gutter={[8, 8]}>
								{orders.map((order) => (
									<Col
										key={order.id}
										span={8}
									>
										<OrderCard
											isDark={darkMode}
											name={order.name}
											src={order.cover}
										/>
									</Col>
								))}
							</Row>
						</Flex>
					</Col>
					<Col
						span={6}
						style={{ position: 'relative' }}
					>
						<Divider
							type="vertical"
							style={{ height: 600, position: 'absolute', top: 0, left: 0 }}
						/>
						<Flex
							gap={8}
							vertical
							style={{ padding: 16 }}
						>
							<Text>
								<Text strong>Эл. почта: </Text>
								example@mail.org
							</Text>
							<Text>
								<Text strong>Тел.: </Text>
								+7 (912) 345-67-89
							</Text>
							<Title
								level={5}
								style={{ marginTop: 0 }}
							>
								Точки доставки:
							</Title>
							{deliveryPoints.map(({ address, date, id }) => (
								<Card
									key={id}
									styles={{ body: { padding: 8 } }}
								>
									<Flex gap={8}>
										<Radio />
										<TruckOutlined style={{ fontSize: 32 }} />
										<Flex
											vertical
											gap={4}
											style={{ paddingLeft: 4 }}
										>
											<Text>
												Адрес: <Text type="secondary">{address}</Text>
											</Text>
											<Text>
												Дата изменения:{' '}
												<Text type="secondary">{date.format('DD.MM.YYYY HH:mm:ss')}</Text>
											</Text>
										</Flex>
									</Flex>
								</Card>
							))}
						</Flex>
					</Col>
				</Row>
			</Flex>
		</div>
	);
}

export default Page;
