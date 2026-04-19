'use client';

import { LikeFilled, LikeOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { Button, Card, Flex, Image } from 'antd';
import Text from 'antd/es/typography/Text';
import { useState } from 'react';

export interface IServiceCardProps {
	name: string;
	imageSrc: string;
	imageAlt: string;
	price: number;
	/** Переход на оформление заказа с предзаполнением по услуге каталога */
	onOrderClick?: () => void;
}

export const ServiceCard = (props: IServiceCardProps) => {
	const { imageAlt, imageSrc, name, onOrderClick, price } = props;

	const [liked, setLiked] = useState<boolean>(false);

	return (
		<Card styles={{ body: { padding: 0, borderRadius: 16, overflow: 'hidden' } }}>
			<Flex
				vertical
				style={{ position: 'relative' }}
			>
				<Button
					style={{ position: 'absolute', right: 16, top: 16, zIndex: 2 }}
					icon={liked ? <LikeFilled /> : <LikeOutlined />}
					onClick={() => setLiked((prev) => !prev)}
				/>
				<Image
					src={imageSrc}
					alt={imageAlt}
					width="100%"
					height={300}
					preview={false}
				/>
				<Flex
					vertical
					style={{ padding: 16 }}
				>
					<Text strong>{name}</Text>
					<Flex
						gap={8}
						style={{ alignSelf: 'end' }}
						align="center"
					>
						<Text>{price}₽</Text>
						<Button
							type="primary"
							size="small"
							onClick={() => onOrderClick?.()}
						>
							<ShoppingCartOutlined />
							Заказать
						</Button>
					</Flex>
				</Flex>
			</Flex>
		</Card>
	);
};
