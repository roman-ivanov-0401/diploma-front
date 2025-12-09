'use client';

import { ReactNode, useRef } from 'react';

import styles from './page.module.scss';
import { Card, Carousel, Col, Flex, Row, Image } from 'antd';

import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import { EyeOutlined, StarFilled } from '@ant-design/icons';
import { Order, OrderCard } from '@libs/shared';

import TempImage from '../3.jpg';
import { useThemeStore } from '../../../theme';
import { D3Render } from '../../../3d';

const carouselImagesPaths = ['/c2.jpg', '/c4.jpeg'];

const orders: Order[] = Array.from({ length: 6 }, (_, i) => i).map((index) => ({
	id: index,
	cover: TempImage.src,
	name: `order ${index + 1}`,
}));

function Page({ params }: { params: { slug: string } }): ReactNode {
	const leftSectionRef = useRef<HTMLDivElement | null>(null);
	const cachedWidthRef = useRef<number>(0);

	if (!cachedWidthRef.current && leftSectionRef.current?.clientWidth) {
		cachedWidthRef.current = leftSectionRef.current.clientWidth;
	}

	const { darkMode } = useThemeStore();

	return (
		<div className={styles['page']}>
			<Flex gap={16}>
				<div
					className={styles['left-section']}
					ref={leftSectionRef}
				>
					<Carousel
						arrows
						infinite
						style={{
							width: cachedWidthRef.current,
							borderRadius: 16,
							overflow: 'hidden',
						}}
					>
						<D3Render width={cachedWidthRef.current} />
						{carouselImagesPaths.map((image) => (
							<Image
								key={image}
								src={image}
								alt={image}
								width={cachedWidthRef.current}
								className={styles['image']}
								preview={{
									mask: (
										<Flex gap={4}>
											<EyeOutlined />
											Предпросмотр
										</Flex>
									),
								}}
							/>
						))}
					</Carousel>
				</div>
				<Flex
					className={styles['right-section']}
					vertical
					gap={16}
				>
					<Flex vertical>
						<Title level={2}>Заказ #{params.slug}</Title>
						<Text>
							<Text strong> Дата поступления заказа:</Text> 02.02.2020
						</Text>
						<Text>
							<Text strong>Дата выполнения заказа:</Text> 04.04.2020
						</Text>
						<Text>
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque error corrupti nobis
							nesciunt ipsam. Libero voluptas eius sequi, aliquam cum corporis maxime quas odio
							repellendus ex quia dignissimos asperiores consequuntur?
						</Text>
					</Flex>
					<Card classNames={{ body: styles['review-card__body'] }}>
						<Flex
							className={styles['review-card__rate']}
							gap={4}
						>
							<Text>5/5</Text>
							<StarFilled className={styles['review-card__star-icon']} />
						</Flex>
						<Title
							level={4}
							style={{ marginTop: 0 }}
						>
							Отзыв клиента:
						</Title>
						<Text style={{ padding: 8, display: 'block' }}>
							Lorem ipsum dolor sit amet consectetur adipisicing elit. A, cumque tempora! Illum mollitia
							voluptates atque commodi corrupti minus itaque sapiente, voluptatum optio cumque aut eius ex
							rem aliquam debitis nihil.
						</Text>
					</Card>
				</Flex>
			</Flex>
			<Flex
				vertical
				style={{ padding: '0 16px' }}
			>
				<Title level={2}>Другие заказы пользователя:</Title>
				<Row gutter={[16, 16]}>
					{orders.map((order) => (
						<Col
							span={6}
							key={order.id}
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
		</div>
	);
}

export default Page;
