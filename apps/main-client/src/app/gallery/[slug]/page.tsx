'use client';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

import styles from './page.module.scss';
import {
	Alert,
	Button,
	Card,
	Carousel,
	Col,
	Empty,
	Flex,
	Form,
	Image,
	Input,
	Rate,
	Row,
	Spin,
	message,
} from 'antd';
import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import { ArrowLeftOutlined, EyeOutlined } from '@ant-design/icons';
import {
	GatewayRequestError,
	OrderCard,
	addFavoriteOrder,
	createOrderReview,
	fetchGalleryItem,
	listOrderReviews,
	removeFavoriteOrder,
	resolveGatewayAssetUrl,
	type GalleryItemDto,
	type OrderReviewDto,
} from '@libs/shared';
import { useThemeStore } from '../../../theme';
import { D3Render } from '../../../3d';
import { useAuthStore } from '../../../auth/model/store';

function formatRuDate(iso: string): string {
	const s = iso?.trim();
	if (!s) {
		return '—';
	}
	const d = new Date(s);
	if (Number.isNaN(d.getTime())) {
		return '—';
	}
	return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function parseOrderId(raw: string | string[] | undefined): number {
	const s = Array.isArray(raw) ? raw[0] : raw;
	const n = Number(s);
	return Number.isFinite(n) && n >= 1 ? n : NaN;
}

type Slide =
	| { kind: 'image'; url: string; key: string }
	| { kind: 'model'; url: string; key: string };

function isRasterImagePath(path: string): boolean {
	const lower = path.split('?')[0]?.toLowerCase() ?? '';
	return /\.(png|jpe?g|gif|webp|bmp|svg)(\?|$)/i.test(lower);
}

function isModelFilePath(path: string): boolean {
	const lower = path.split('?')[0]?.toLowerCase() ?? '';
	return lower.endsWith('.stl') || lower.endsWith('.obj');
}

/** Первый путь с API — всегда 3D из `File_Order` (type=`3d`); остальные — изображения (type=`image`). */
function buildSlides(slider: string[]): Slide[] {
	return slider.map((path, i) => {
		const url = resolveGatewayAssetUrl(path);
		const key = `s-${i}-${path}`;
		const modelByExt = isModelFilePath(path);
		const raster = isRasterImagePath(path);
		// Слайд 0 с бэка — модель заказа; дальше только картинки. Если расширение нестандартное, первый слайд всё равно пробуем как 3D-вьюер.
		if (i === 0 && (modelByExt || !raster)) {
			return { kind: 'model', url, key: `m-${key}` };
		}
		return { kind: 'image', url, key: `i-${key}` };
	});
}

function Page(): ReactNode {
	const params = useParams();
	const router = useRouter();
	const accessToken = useAuthStore((s) => s.accessToken);
	const user = useAuthStore((s) => s.user);
	const { darkMode } = useThemeStore();

	const orderId = parseOrderId(params?.slug);

	const [item, setItem] = useState<GalleryItemDto | null>(null);
	const [loading, setLoading] = useState(true);
	const [notFound, setNotFound] = useState(false);
	const [favoritingId, setFavoritingId] = useState<number | null>(null);
	const [relatedLikes, setRelatedLikes] = useState<Record<number, boolean>>({});
	const [reviews, setReviews] = useState<OrderReviewDto[]>([]);
	const [reviewsLoading, setReviewsLoading] = useState(false);
	const [reviewSubmitting, setReviewSubmitting] = useState(false);
	const [reviewForm] = Form.useForm<{ title: string; content: string; rate: number }>();

	const carouselWrapRef = useRef<HTMLDivElement | null>(null);
	const [carouselWidth, setCarouselWidth] = useState(360);

	useEffect(() => {
		const el = carouselWrapRef.current;
		if (!el) {
			return;
		}
		const apply = () => setCarouselWidth(Math.max(280, Math.floor(el.clientWidth)));
		apply();
		const ro = new ResizeObserver(apply);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	const load = useCallback(async () => {
		if (!Number.isFinite(orderId)) {
			setNotFound(true);
			setItem(null);
			setLoading(false);
			return;
		}
		setLoading(true);
		setNotFound(false);
		try {
			const data = await fetchGalleryItem(orderId, accessToken || undefined, { notifyOnError: false });
			setItem(data);
			const likes: Record<number, boolean> = {};
			for (const o of data.otherUsersOrders) {
				likes[o.id] = o.isLiked;
			}
			setRelatedLikes(likes);
		} catch (e: unknown) {
			setItem(null);
			if (e instanceof GatewayRequestError && e.status === 404) {
				setNotFound(true);
			} else {
				message.error('Не удалось загрузить позицию галереи');
				setNotFound(false);
			}
		} finally {
			setLoading(false);
		}
	}, [orderId, accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const loadReviews = useCallback(async () => {
		if (!Number.isFinite(orderId)) {
			return;
		}
		setReviewsLoading(true);
		try {
			const res = await listOrderReviews(orderId, { skip: 0, take: 100 });
			setReviews(res.records);
		} catch {
			message.warning('Не удалось загрузить отзывы');
			setReviews([]);
		} finally {
			setReviewsLoading(false);
		}
	}, [orderId]);

	useEffect(() => {
		if (item) {
			void loadReviews();
		}
	}, [item, loadReviews]);

	const handleRelatedFavorite = useCallback(
		async (relatedId: number) => {
			if (!accessToken) {
				message.warning('Войдите в аккаунт, чтобы сохранять работы в избранном');
				return;
			}
			setFavoritingId(relatedId);
			const was = Boolean(relatedLikes[relatedId]);
			try {
				if (was) {
					await removeFavoriteOrder(accessToken, relatedId);
					message.success('Убрано из избранного');
				} else {
					await addFavoriteOrder(accessToken, relatedId);
					message.success('Добавлено в избранное');
				}
				setRelatedLikes((prev) => ({ ...prev, [relatedId]: !was }));
			} catch {
				message.error('Не удалось обновить избранное');
			} finally {
				setFavoritingId(null);
			}
		},
		[accessToken, relatedLikes],
	);

	const slides = item ? buildSlides(item.slider) : [];
	const userHasReview = Boolean(user?.id && reviews.some((r) => r.user_id === user.id));
	const showReviewForm = Boolean(item?.canSubmitReview && accessToken && !userHasReview);

	if (!Number.isFinite(orderId)) {
		return (
			<div className={styles['page']}>
				<Empty description="Некорректный адрес">
					<Button
						type="primary"
						onClick={() => router.push('/gallery')}
					>
						К галерее
					</Button>
				</Empty>
			</div>
		);
	}

	return (
		<div className={styles['page']}>
			<Flex style={{ padding: '0 16px 16px' }}>
				<Button
					type="link"
					icon={<ArrowLeftOutlined />}
					onClick={() => router.push('/gallery')}
				>
					К галерее
				</Button>
			</Flex>

			<Spin spinning={loading}>
				{notFound ? (
					<Empty
						description="Позиция не найдена или снята с публикации"
						style={{ marginTop: 48 }}
					>
						<Button
							type="primary"
							onClick={() => router.push('/gallery')}
						>
							К галерее
						</Button>
					</Empty>
				) : item ? (
					<>
						<Row
							className={styles['mainRow']}
							gutter={[16, 24]}
							align="top"
						>
							<Col
								xs={24}
								lg={10}
								xl={8}
							>
								<div
									className={styles['carouselCol']}
									ref={carouselWrapRef}
								>
									{slides.length === 0 ? (
										<div
											className={styles['carouselFallback']}
											style={{ minHeight: carouselWidth }}
										>
											<Text type="secondary">Нет вложений для слайдера</Text>
										</div>
									) : (
										<Carousel
											arrows
											infinite={false}
											style={{
												width: carouselWidth,
												borderRadius: 16,
												overflow: 'hidden',
											}}
										>
											{slides.map((slide) =>
												slide.kind === 'model' ? (
													<div key={slide.key}>
														<D3Render
															width={carouselWidth}
															modelUrl={slide.url}
														/>
													</div>
												) : (
													<Image
														key={slide.key}
														src={slide.url}
														alt=""
														width={carouselWidth}
														height={carouselWidth}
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
												),
											)}
										</Carousel>
									)}
								</div>
							</Col>
							<Col
								xs={24}
								lg={14}
								xl={9}
							>
								<Flex
									className={styles['infoCol']}
									vertical
									gap={16}
								>
									<Flex vertical>
										<Title
											level={2}
											style={{ marginTop: 0 }}
										>
											{item.orderName || `Заказ #${orderId}`}
										</Title>
										<Text>
											<Text strong> Дата поступления заказа:</Text> {formatRuDate(item.dateIn)}
										</Text>
										<Text>
											<Text strong>Дата выполнения заказа:</Text> {formatRuDate(item.dateOut)}
										</Text>
										{item.description?.trim() ? (
											<Text style={{ whiteSpace: 'pre-wrap' }}>{item.description}</Text>
										) : (
											<Text type="secondary">Описание не указано.</Text>
										)}
									</Flex>
									<Flex gap={12} wrap="wrap">
										<Button
											type="primary"
											size="large"
											onClick={() => router.push(`/my-order?fromGallery=${String(orderId)}`)}
										>
											Заказать на основе этой работы
										</Button>
									</Flex>
								</Flex>
							</Col>
							<Col
								xs={24}
								lg={24}
								xl={7}
							>
								<div className={styles['reviewsCol']}>
									<Flex
										vertical
										gap={16}
									>
										<Title
											level={2}
											style={{ marginTop: 0 }}
										>
											Отзывы
										</Title>
										<Spin spinning={reviewsLoading}>
											{reviews.length === 0 && !reviewsLoading ? (
												<Text type="secondary">Пока нет отзывов.</Text>
											) : (
												<Flex
													vertical
													gap={12}
												>
													{reviews.map((r) => (
														<Card
															key={r.id}
															size="small"
														>
															<Flex
																justify="space-between"
																align="start"
																wrap="wrap"
																gap={8}
															>
																<Text strong>{r.title}</Text>
																<Rate
																	disabled
																	value={r.rate}
																	count={5}
																/>
															</Flex>
															<Text
																type="secondary"
																style={{ fontSize: 12, display: 'block', marginBottom: 8 }}
															>
																Пользователь #{r.user_id}
															</Text>
															<Text style={{ whiteSpace: 'pre-wrap' }}>{r.content}</Text>
														</Card>
													))}
												</Flex>
											)}
										</Spin>

										{!item.canSubmitReview ? (
											<Alert
												type="info"
												showIcon
												message="Оставить отзыв может только владелец этого заказа. Войдите под его учётной записью."
											/>
										) : null}

										{showReviewForm ? (
											<Card
												title="Ваш отзыв"
												size="small"
											>
												<Form
													form={reviewForm}
													layout="vertical"
													onFinish={async (v) => {
														if (!accessToken) {
															return;
														}
														setReviewSubmitting(true);
														try {
															await createOrderReview(accessToken, orderId, {
																title: v.title.trim(),
																content: v.content.trim(),
																rate: v.rate,
															});
															message.success('Отзыв опубликован');
															reviewForm.resetFields();
															reviewForm.setFieldsValue({ rate: 5 });
															await loadReviews();
														} catch {
															message.error('Не удалось отправить отзыв');
														} finally {
															setReviewSubmitting(false);
														}
													}}
													initialValues={{ rate: 5 }}
												>
													<Form.Item
														name="title"
														label="Заголовок"
														rules={[
															{ required: true, message: 'Укажите заголовок' },
															{ max: 1000, message: 'Не более 1000 символов' },
														]}
													>
														<Input placeholder="Кратко о работе" />
													</Form.Item>
													<Form.Item
														name="rate"
														label="Оценка"
														rules={[{ required: true, message: 'Выберите оценку' }]}
													>
														<Rate count={5} />
													</Form.Item>
													<Form.Item
														name="content"
														label="Текст отзыва"
														rules={[
															{ required: true, message: 'Напишите текст отзыва' },
															{ max: 10000, message: 'Не более 10000 символов' },
														]}
													>
														<Input.TextArea
															rows={5}
															placeholder="Поделитесь впечатлениями о заказе"
															showCount
															maxLength={10000}
														/>
													</Form.Item>
													<Form.Item>
														<Button
															type="primary"
															htmlType="submit"
															loading={reviewSubmitting}
														>
															Отправить отзыв
														</Button>
													</Form.Item>
												</Form>
											</Card>
										) : null}

										{item.canSubmitReview && accessToken && userHasReview ? (
											<Alert
												type="success"
												showIcon
												message="Вы уже оставили отзыв к этому заказу."
											/>
										) : null}
									</Flex>
								</div>
							</Col>
						</Row>

						{item.otherUsersOrders.length > 0 ? (
							<Flex
								vertical
								style={{ padding: '24px 16px 0' }}
							>
								<Title level={2}>Другие работы в галерее:</Title>
								<Row gutter={[16, 16]}>
									{item.otherUsersOrders.map((order) => (
										<Col
											xs={24}
											sm={12}
											md={8}
											lg={6}
											key={order.id}
										>
											<div
												onClick={() => router.push(`/gallery/${String(order.id)}`)}
												onKeyDown={(e) => {
													if (e.key === 'Enter' || e.key === ' ') {
														e.preventDefault();
														router.push(`/gallery/${String(order.id)}`);
													}
												}}
												role="link"
												tabIndex={0}
											>
												<OrderCard
													name={order.name}
													src={resolveGatewayAssetUrl(order.cover)}
													isDark={darkMode}
													isInFavorite={Boolean(relatedLikes[order.id])}
													favoriteLoading={favoritingId === order.id}
													onFavoriteClick={() => void handleRelatedFavorite(order.id)}
													onOrderFromGallery={() =>
														router.push(`/my-order?fromGallery=${String(order.id)}`)
													}
												/>
											</div>
										</Col>
									))}
								</Row>
							</Flex>
						) : null}
					</>
				) : null}
			</Spin>
		</div>
	);
}

export default Page;
