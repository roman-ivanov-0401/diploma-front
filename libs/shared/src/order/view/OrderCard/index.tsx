'use client';

import { LikeFilled, LikeOutlined, ShoppingOutlined } from '@ant-design/icons';
import { Button, Card, Flex, Image, Tooltip } from 'antd';
import Text from 'antd/es/typography/Text';

import styles from './index.module.scss';
import { useState } from 'react';

export interface IOrderViewProps {
	src: string;
	name: string;
	isDark: boolean;
}

const SHOPPING_BUTTON = 'Заказать';
const LIKE_BUTTON = 'Нравится';

export const OrderCard = (props: IOrderViewProps) => {
	const { name, src, isDark } = props;

	const [liked, setLiked] = useState<boolean>(false);

	return (
		<Card
			rootClassName={styles['order-card__container'] + (isDark ? ` ${styles['order-card__container_dark']}` : '')}
		>
			<Flex
				vertical
				className={styles['order-card']}
				gap={16}
			>
				<Flex
					gap={8}
					className={styles['order-card__actions']}
				>
					<Tooltip title={SHOPPING_BUTTON}>
						<Button icon={<ShoppingOutlined />} />
					</Tooltip>
					<Tooltip title={LIKE_BUTTON}>
						<Button
							icon={liked ? <LikeFilled /> : <LikeOutlined />}
							onClick={() => setLiked((prev) => !prev)}
						/>
					</Tooltip>
				</Flex>
				<Image
					src={src}
					preview={false}
					wrapperClassName={styles['order-card__image-wrapper']}
				/>
				<Flex>
					<Text strong>{name}</Text>
				</Flex>
			</Flex>
		</Card>
	);
};
