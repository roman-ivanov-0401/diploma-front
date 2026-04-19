'use client';

import type { CSSProperties } from 'react';
import { ReactNode, useCallback, useEffect, useMemo, useState } from 'react';

import styles from './page.module.scss';
import { Avatar, Card, Col, Divider, Flex, Grid, Radio, Row, Spin, Steps, Typography, Upload, message } from 'antd';
import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import {
	DeliveryPoint,
	GatewayRequestError,
	Order,
	OrderCard,
	Service,
	ServiceCard,
	authGatewayGetMe,
	fetchCabinet,
	patchMeProfile,
	resolveGatewayAssetUrl,
	uploadGatewayFile,
	type MeUser,
} from '@libs/shared';
import { TruckOutlined, UserOutlined } from '@ant-design/icons';

import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../theme';
import { useAuthStore } from '../../auth/model/store';
import { ProfileEditSection } from './ProfileEditSection';
import { DeliveryPointsSection } from './DeliveryPointsSection';

function Page(): ReactNode {
	const router = useRouter();
	const { darkMode } = useThemeStore();
	const accessToken = useAuthStore((s) => s.accessToken);
	const setUser = useAuthStore((s) => s.setUser);
	const screens = Grid.useBreakpoint();
	const isMobile = !screens.md;

	const [loading, setLoading] = useState(true);
	const [data, setData] = useState<Awaited<ReturnType<typeof fetchCabinet>> | null>(null);
	const [meProfile, setMeProfile] = useState<MeUser | null>(null);
	const [meLoading, setMeLoading] = useState(false);
	const [coverUploading, setCoverUploading] = useState(false);
	const [avatarUploading, setAvatarUploading] = useState(false);

	const heroMetrics = useMemo(() => {
		if (isMobile) {
			return { coverHeight: 160, avatarSize: 112, marginBottom: 72 };
		}
		return { coverHeight: 300, avatarSize: 256, marginBottom: 128 };
	}, [isMobile]);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			setLoading(true);
			try {
				const res = await fetchCabinet(accessToken || undefined);
				if (!cancelled) {
					setData(res);
				}
			} catch {
				if (!cancelled) {
					message.error('Не удалось загрузить личный кабинет');
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [accessToken]);

	useEffect(() => {
		if (!accessToken) {
			setMeProfile(null);
			return;
		}
		let cancelled = false;
		(async () => {
			setMeLoading(true);
			try {
				const me = await authGatewayGetMe(accessToken);
				if (!cancelled) {
					setMeProfile(me);
					setUser(me);
				}
			} catch {
				if (!cancelled) {
					setMeProfile(null);
					message.warning('Не удалось загрузить профиль для редактирования');
				}
			} finally {
				if (!cancelled) {
					setMeLoading(false);
				}
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [accessToken, setUser]);

	const deliveryPointsReadonly: DeliveryPoint[] =
		data?.deliveryPoints?.map((d) => ({
			id: d.id,
			address: d.address,
			date: dayjs(d.date),
		})) ?? [];

	const orderHistory =
		data?.ordersHistory?.map((h) => ({
			title: (
				<span className={styles['stepTitle']}>
					<Text strong>{h.name}</Text>{' '}
					<Text
						type="secondary"
						className={styles['stepMeta']}
					>
						(от {dayjs(h.date).format(isMobile ? 'DD.MM.YY' : 'DD.MM.YYYY HH:mm:ss')})
					</Text>
				</span>
			),
			description: (
				<Text
					type="secondary"
					style={{ fontSize: isMobile ? 13 : undefined }}
				>
					{h.description}
				</Text>
			),
		})) ?? [];

	const services: Service[] =
		data?.favorites?.services?.map((s) => ({
			id: s.id,
			imageAlt: s.name,
			imageSrc: resolveGatewayAssetUrl(s.imageSrc),
			name: s.name,
			price: s.price,
		})) ?? [];

	const orders: Order[] =
		data?.favorites?.orders?.map((o) => ({
			id: o.id,
			cover: resolveGatewayAssetUrl(o.cover),
			name: o.name,
		})) ?? [];

	const displayName = meProfile?.fullname ?? data?.fullname ?? 'Профиль';
	const rawAvatar = meProfile?.avatar ?? data?.avatar ?? null;
	const rawCover = meProfile?.cover ?? data?.cover ?? null;
	const avatarSrc = rawAvatar ? resolveGatewayAssetUrl(rawAvatar) : undefined;
	const coverBgStyle: CSSProperties = rawCover
		? { backgroundImage: `url(${resolveGatewayAssetUrl(rawCover)})` }
		: {};

	const canEditProfile = Boolean(accessToken && meProfile);

	const onMediaUploaded = useCallback(
		async (field: 'avatar' | 'cover', file: File) => {
			if (!accessToken || !meProfile) {
				return;
			}
			if (field === 'cover') {
				setCoverUploading(true);
			} else {
				setAvatarUploading(true);
			}
			try {
				const meta = await uploadGatewayFile(accessToken, file, { type: 'image' });
				const next = await patchMeProfile(accessToken, { [field]: meta.path });
				setMeProfile(next);
				setUser(next);
			} catch (e) {
				const text =
					e instanceof GatewayRequestError ? e.bodyText : e instanceof Error ? e.message : 'Ошибка загрузки';
				message.error(text.slice(0, 240));
			} finally {
				setCoverUploading(false);
				setAvatarUploading(false);
			}
		},
		[accessToken, meProfile, setUser],
	);

	const sidebarEdit =
		canEditProfile && meProfile ? (
			<>
				<ProfileEditSection
					accessToken={accessToken}
					profile={meProfile}
					onSaved={(next) => {
						setMeProfile(next);
						setUser(next);
					}}
				/>
				<DeliveryPointsSection
					accessToken={accessToken}
					points={meProfile.deliveryPoints}
					onPointsChange={(next) => {
						setMeProfile((prev) => (prev ? { ...prev, deliveryPoints: next } : prev));
					}}
					compact={isMobile}
				/>
			</>
		) : null;

	const sidebarGuest = (
		<>
			<Text className={styles['contactText']}>
				<Text strong>Эл. почта: </Text>
				{meProfile?.email ?? data?.email ?? '—'}
			</Text>
			<Text className={styles['contactText']}>
				<Text strong>Тел.: </Text>
				{meProfile?.phone ?? data?.phone ?? '—'}
			</Text>
			<Title
				level={5}
				style={{ marginTop: 0 }}
				className={styles['sectionTitle']}
			>
				Точки доставки:
			</Title>
			{accessToken && !meProfile && !meLoading ? (
				<Typography.Text type="secondary">
					Не удалось загрузить данные профиля для редактирования. Обновите страницу или проверьте
					авторизацию.
				</Typography.Text>
			) : null}
			{deliveryPointsReadonly.map(({ address, date, id }) => (
				<Card
					key={id}
					styles={{ body: { padding: isMobile ? 10 : 8 } }}
				>
					<Flex
						gap={8}
						wrap="wrap"
					>
						<Radio disabled />
						<TruckOutlined style={{ fontSize: isMobile ? 24 : 32 }} />
						<Flex
							vertical
							gap={4}
							style={{ paddingLeft: 4, minWidth: 0, flex: 1 }}
						>
							<Text className={styles['contactText']}>
								Адрес: <Text type="secondary">{address}</Text>
							</Text>
							<Text className={styles['contactText']}>
								Дата изменения:{' '}
								<Text type="secondary">
									{date.format(isMobile ? 'DD.MM.YY HH:mm' : 'DD.MM.YYYY HH:mm:ss')}
								</Text>
							</Text>
						</Flex>
					</Flex>
				</Card>
			))}
		</>
	);

	return (
		<Spin spinning={loading}>
			<div className={styles['page']}>
				<Flex vertical>
					<div
						className={styles['hero']}
						style={{
							height: heroMetrics.coverHeight,
							marginBottom: heroMetrics.marginBottom,
						}}
					>
						<div
							className={styles['heroBg']}
							style={coverBgStyle}
						/>
						{canEditProfile ? (
							<Upload
								className={styles['coverUpload']}
								showUploadList={false}
								accept="image/*"
								disabled={coverUploading}
								beforeUpload={(file) => {
									void onMediaUploaded('cover', file);
									return false;
								}}
							>
								<div
									className={styles['coverEditLayer']}
									role="button"
									tabIndex={0}
									aria-label="Изменить обложку профиля"
								>
									<Spin spinning={coverUploading}>
										<span className={styles['coverEditHint']}>Изменить обложку</span>
									</Spin>
								</div>
							</Upload>
						) : null}
						<div
							className={styles['avatarSlot']}
							style={{
								width: heroMetrics.avatarSize,
								height: heroMetrics.avatarSize,
							}}
						>
							<div className={styles['avatarInner']}>
								<Spin spinning={avatarUploading}>
									<Avatar
										className={styles['heroAvatar']}
										src={avatarSrc}
										icon={avatarSrc ? undefined : <UserOutlined />}
										size={heroMetrics.avatarSize}
									/>
								</Spin>
								{canEditProfile ? (
									<Upload
										className={styles['avatarUpload']}
										showUploadList={false}
										accept="image/*"
										disabled={avatarUploading}
										beforeUpload={(file) => {
											void onMediaUploaded('avatar', file);
											return false;
										}}
									>
										<div
											className={styles['avatarEditLayer']}
											role="button"
											tabIndex={0}
											aria-label="Изменить аватар"
										>
											Изменить
										</div>
									</Upload>
								) : null}
							</div>
						</div>
					</div>
					<Row gutter={[isMobile ? 0 : 16, 16]}>
						<Col
							xs={24}
							lg={16}
							xl={18}
							className={styles['mainCol']}
						>
							<Title
								level={1}
								className={styles['profileTitle']}
							>
								{displayName}
							</Title>
							<Flex
								vertical
								gap={16}
							>
								<Title
									level={2}
									className={styles['sectionTitle']}
								>
									История заказов
								</Title>
								{orderHistory.length ? (
									<Steps
										progressDot
										current={orderHistory.length}
										direction="vertical"
										items={orderHistory}
										size={isMobile ? 'small' : 'default'}
									/>
								) : (
									<Typography.Text type="secondary">Нет завершённых заказов</Typography.Text>
								)}
								<Title
									level={2}
									className={styles['sectionTitle']}
								>
									Избранные услуги
								</Title>
								<Row gutter={[8, 8]}>
									{services.map((service) => (
										<Col
											key={service.id}
											xs={24}
											sm={12}
											lg={8}
										>
											<ServiceCard
												{...service}
												onOrderClick={() => router.push(`/my-order?fromService=${service.id}`)}
											/>
										</Col>
									))}
								</Row>
								<Title
									level={2}
									className={styles['sectionTitle']}
								>
									Избранные заказы
								</Title>
								<Row gutter={[8, 8]}>
									{orders.map((order) => (
										<Col
											key={order.id}
											xs={24}
											sm={12}
											lg={8}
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
							xs={24}
							lg={8}
							xl={6}
							className={styles['sidebarCol']}
						>
							<Divider
								type="vertical"
								className={styles['sidebarDivider']}
							/>
							<Flex
								gap={16}
								vertical
								className={styles['sidebarContent']}
							>
								{canEditProfile ? (
									sidebarEdit
								) : accessToken && meLoading ? (
									<Spin tip="Загрузка профиля…" />
								) : (
									sidebarGuest
								)}
							</Flex>
						</Col>
					</Row>
				</Flex>
			</div>
		</Spin>
	);
}

export default Page;
