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
	/** Состояние «в избранном» с сервера (при переданном `onFavoriteClick`). */
	isInFavorite?: boolean;
	/** Клик по «Нравится»: вызов API избранного; `stopPropagation` выполняется внутри. */
	onFavoriteClick?: () => void | Promise<void>;
	favoriteLoading?: boolean;
	/** Скрыть кнопку «Заказать» (если не нужна отдельная кнопка перехода в магазин). */
	hideShoppingButton?: boolean;
	/** Галерея: «Заказ на основе этой работы» — переход на оформление с предзаполнением (вызывать с `router.push`). */
	onOrderFromGallery?: () => void;
}

const SHOPPING_BUTTON = 'Заказать';
const LIKE_BUTTON = 'Нравится';

export const OrderCard = (props: IOrderViewProps) => {
	const {
		favoriteLoading,
		hideShoppingButton,
		isInFavorite,
		name,
		onFavoriteClick,
		onOrderFromGallery,
		src,
		isDark,
	} = props;

	const controlledFavorite = onFavoriteClick != null;
	const [localLiked, setLocalLiked] = useState(false);
	const liked = controlledFavorite ? Boolean(isInFavorite) : localLiked;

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
					{onOrderFromGallery ? (
						<Tooltip title="Оформить заказ на основе этой работы">
							<Button
								type="primary"
								icon={<ShoppingOutlined />}
								onClick={(e) => {
									e.stopPropagation();
									onOrderFromGallery();
								}}
							/>
						</Tooltip>
					) : !hideShoppingButton ? (
						<Tooltip title={SHOPPING_BUTTON}>
							<Button icon={<ShoppingOutlined />} />
						</Tooltip>
					) : null}
					<Tooltip title={LIKE_BUTTON}>
						<Button
							loading={Boolean(favoriteLoading)}
							icon={liked ? <LikeFilled /> : <LikeOutlined />}
							onClick={(e) => {
								e.stopPropagation();
								if (controlledFavorite) {
									void onFavoriteClick();
								} else {
									setLocalLiked((prev) => !prev);
								}
							}}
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
