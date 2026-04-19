'use client';

import {
	Order,
	OrderCard,
	SearchAndFiltersWidget,
	addFavoriteOrder,
	fetchGalleryList,
	removeFavoriteOrder,
	resolveGatewayAssetUrl,
} from '@libs/shared';
import { Col, Flex, Grid, Row, Spin, message } from 'antd';
import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';

import { useThemeStore } from '../../theme';

import styles from './page.module.scss';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../auth/model/store';

const PAGE_SIZE = 200;
const SEARCH_DEBOUNCE_MS = 400;

function Page(): ReactNode {
	const { darkMode } = useThemeStore();
	const accessToken = useAuthStore((s) => s.accessToken);
	const screens = Grid.useBreakpoint();

	const [loading, setLoading] = useState(true);
	const [ordersState, setOrdersState] = useState<Order[]>([]);
	const [favoritingId, setFavoritingId] = useState<number | null>(null);
	const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const router = useRouter();

	const load = useCallback(
		async (q: string) => {
			setLoading(true);
			try {
				const query = q.trim();
				const acc: Order[] = [];
				let skip = 0;
				let total = 0;
				for (;;) {
					const res = await fetchGalleryList(
						{ skip, take: PAGE_SIZE, search: query || undefined },
						accessToken || undefined,
					);
					total = res.total;
					for (const r of res.records) {
						acc.push({
							id: r.id,
							cover: resolveGatewayAssetUrl(r.cover),
							name: r.name,
							isInFavorite: r.isInFavorite,
						});
					}
					if (res.records.length === 0 || acc.length >= total) {
						break;
					}
					skip += PAGE_SIZE;
				}
				setOrdersState(acc);
			} catch {
				message.error('Не удалось загрузить галерею (проверьте gateway на порту 4000)');
				setOrdersState([]);
			} finally {
				setLoading(false);
			}
		},
		[accessToken],
	);

	useEffect(() => {
		void load('');
	}, [load]);

	useEffect(() => {
		return () => {
			if (searchDebounceRef.current) {
				clearTimeout(searchDebounceRef.current);
			}
		};
	}, []);

	const handleFavoriteToggle = useCallback(
		async (order: Order) => {
			if (!accessToken) {
				message.warning('Войдите в аккаунт, чтобы сохранять работы в избранном');
				return;
			}
			setFavoritingId(order.id);
			const wasLiked = Boolean(order.isInFavorite);
			try {
				if (wasLiked) {
					await removeFavoriteOrder(accessToken, order.id);
					message.success('Убрано из избранного');
				} else {
					await addFavoriteOrder(accessToken, order.id);
					message.success('Добавлено в избранное');
				}
				setOrdersState((prev) =>
					prev.map((o) => (o.id === order.id ? { ...o, isInFavorite: !wasLiked } : o)),
				);
			} catch {
				message.error('Не удалось обновить избранное');
			} finally {
				setFavoritingId(null);
			}
		},
		[accessToken],
	);

	const handleSearchChange = useCallback(
		(newValue: string) => {
			if (searchDebounceRef.current) {
				clearTimeout(searchDebounceRef.current);
			}
			searchDebounceRef.current = setTimeout(() => {
				searchDebounceRef.current = null;
				void load(newValue);
			}, SEARCH_DEBOUNCE_MS);
		},
		[load],
	);

	const colSpan = !screens.md ? 24 : !screens.lg ? 12 : 6;

	return (
		<Flex
			vertical
			gap={16}
			className={styles['page']}
		>
			<SearchAndFiltersWidget onClick={handleSearchChange} />
			<Spin spinning={loading}>
				<Row
					gutter={[16, 16]}
					style={{ paddingBottom: 16 }}
				>
					{ordersState.map((order) => (
						<Col
							span={colSpan}
							key={order.id}
							onClick={() => router.push('/gallery/' + String(order.id))}
						>
							<OrderCard
								name={order.name}
								src={order.cover}
								isDark={darkMode}
								isInFavorite={order.isInFavorite}
								favoriteLoading={favoritingId === order.id}
								onFavoriteClick={() => void handleFavoriteToggle(order)}
								onOrderFromGallery={() => router.push(`/my-order?fromGallery=${String(order.id)}`)}
							/>
						</Col>
					))}
				</Row>
			</Spin>
		</Flex>
	);
}

export default Page;
