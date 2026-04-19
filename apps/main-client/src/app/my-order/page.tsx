'use client';

import type { FormInstance } from 'antd/es/form';
import { ReactNode, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import styles from './page.module.scss';
import { Button, Card, Flex, Form, Grid, Input, Spin, Typography, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { CustomizationOrder, D3Order } from '../../order';
import {
	createOrder,
	fetchGalleryOrderTemplate,
	fetchPublicCategories,
	fetchPublicDevices,
	fetchPublicFillTypes,
	fetchPublicMaterials,
	fetchPublicServiceById,
	type GalleryOrderTemplateDto,
} from '@libs/shared';
import { useAuthStore } from '../../auth/model/store';
import type { D3OrderForm } from '../../order/model/types/D3OrderForm.type';
import type { CustomizationOrderFormValues } from '../../order/model/types/CustomizationOrderForm.type';

type GuestFormValues = {
	guestEmail: string;
	guestPhone?: string;
	guestName?: string;
};

const guestFieldNames = ['guestEmail', 'guestPhone', 'guestName'] as const;

function newBlockId(): string {
	return `b-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function mapGalleryPrintTemplateToForm(
	t: Extract<GalleryOrderTemplateDto, { orderType: 'print' }>,
): Partial<D3OrderForm> {
	let color: string | undefined;
	if (t.color != null && String(t.color).trim() !== '') {
		const c = String(t.color).trim();
		color = c.startsWith('#') ? c.slice(0, 8) : `#${c.replace(/^#/, '').slice(0, 7)}`;
	}
	return {
		xSize: t.length ?? undefined,
		ySize: t.width ?? undefined,
		zSize: t.height ?? undefined,
		wallThickness: t.wallThickness ?? undefined,
		materialId: t.materialId ?? undefined,
		layerThickness: t.layerThickness ?? undefined,
		fillingDensity: t.fillingDensity ?? undefined,
		fillType: t.fillTypeId ?? undefined,
		speed: t.speed ?? undefined,
		color,
		description: t.description ?? undefined,
	};
}

function mapGalleryCustomizationTemplateToForm(
	t: Extract<GalleryOrderTemplateDto, { orderType: 'customization' }>,
): Partial<CustomizationOrderFormValues> {
	return {
		categoryId: t.categoryId ?? undefined,
		deviceId: t.deviceId ?? undefined,
		description: t.description ?? undefined,
	};
}

type DictOptions = {
	materialOptions: { label: string; value: number }[];
	fillTypeOptions: { label: string; value: number }[];
	deviceOptions: { label: string; value: number }[];
	categoryOptions: { label: string; value: number }[];
};

type PrintOrderSlotProps = DictOptions & {
	blockNumber: number;
	guestForm: FormInstance<GuestFormValues>;
	accessToken: string | undefined;
	onRemove: () => void;
	prefill?: Partial<D3OrderForm> | null;
	/** Связь заказа с услугой каталога (POST /orders → service_ids) */
	linkedServiceIds?: number[] | null;
};

function PrintOrderSlot(props: PrintOrderSlotProps): ReactNode {
	const {
		blockNumber,
		fillTypeOptions,
		guestForm,
		linkedServiceIds,
		materialOptions,
		accessToken,
		onRemove,
		prefill,
	} = props;
	const [form] = Form.useForm<D3OrderForm>();
	const prefillAppliedRef = useRef(false);

	useEffect(() => {
		if (prefillAppliedRef.current || !prefill || Object.keys(prefill).length === 0) {
			return;
		}
		form.setFieldsValue(prefill);
		prefillAppliedRef.current = true;
	}, [form, prefill]);

	const submitPrint = useCallback(async () => {
		try {
			let guest: GuestFormValues | null = null;
			if (!accessToken) {
				guest = await guestForm.validateFields([...guestFieldNames]);
			}
			const v = await form.validateFields();
			const color =
				typeof v.color === 'string' ? v.color.replace(/^#/, '').slice(0, 7) : v.color ?? undefined;
			await createOrder(accessToken || undefined, {
				type: 'print',
				length: v.xSize ?? null,
				width: v.ySize ?? null,
				height: v.zSize ?? null,
				wall_thickness: v.wallThickness ?? null,
				material_id: v.materialId ?? null,
				layer_thickness: v.layerThickness ?? null,
				filling_density: v.fillingDensity ?? null,
				fill_type_id: v.fillType ?? null,
				speed: v.speed ?? null,
				color: color ? (color.startsWith('#') ? color : `#${color}`) : null,
				description: v.description ?? null,
				name: guest?.guestName?.trim() || `Заказ 3D-печати · форма ${blockNumber}`,
				...(linkedServiceIds?.length ? { service_ids: linkedServiceIds } : {}),
				...(guest
					? {
							email: guest.guestEmail.trim(),
							phone: guest.guestPhone?.trim() || undefined,
							fullname: guest.guestName?.trim() || undefined,
						}
					: {}),
			});
			message.success(`Заказ на 3D-печать (форма ${blockNumber}) отправлен`);
			form.resetFields();
		} catch (e) {
			if (e && typeof e === 'object' && 'errorFields' in e) {
				return;
			}
			message.error('Не удалось создать заказ');
		}
	}, [accessToken, blockNumber, form, guestForm, linkedServiceIds]);

	const title = blockNumber > 1 ? `Заказ на 3D-печать · форма ${blockNumber}` : 'Заказ на 3D-печать';

	return (
		<div className={styles['formBlock']}>
			<D3Order
				cardTitle={title}
				style={{ alignSelf: 'center', maxWidth: 960, margin: '0 auto' }}
				form={form}
				materialOptions={materialOptions}
				fillTypeOptions={fillTypeOptions}
			/>
			<Flex
				wrap="wrap"
				gap={12}
				justify="center"
				style={{ marginTop: 16 }}
			>
				<Button
					type="primary"
					size="large"
					onClick={() => void submitPrint()}
				>
					Отправить эту форму
				</Button>
				<Button
					type="link"
					danger
					onClick={onRemove}
				>
					Удалить форму
				</Button>
			</Flex>
		</div>
	);
}

type CustomizationOrderSlotProps = DictOptions & {
	blockNumber: number;
	guestForm: FormInstance<GuestFormValues>;
	accessToken: string | undefined;
	onRemove: () => void;
	prefill?: Partial<CustomizationOrderFormValues> | null;
	linkedServiceIds?: number[] | null;
};

function CustomizationOrderSlot(props: CustomizationOrderSlotProps): ReactNode {
	const {
		blockNumber,
		categoryOptions,
		deviceOptions,
		guestForm,
		linkedServiceIds,
		accessToken,
		onRemove,
		prefill,
	} = props;
	const [form] = Form.useForm<CustomizationOrderFormValues>();
	const prefillAppliedRef = useRef(false);

	useEffect(() => {
		if (prefillAppliedRef.current || !prefill || Object.keys(prefill).length === 0) {
			return;
		}
		form.setFieldsValue(prefill);
		prefillAppliedRef.current = true;
	}, [form, prefill]);

	const submitCustomization = useCallback(async () => {
		try {
			let guest: GuestFormValues | null = null;
			if (!accessToken) {
				guest = await guestForm.validateFields([...guestFieldNames]);
			}
			const c = await form.validateFields();
			await createOrder(accessToken || undefined, {
				type: 'customization',
				category_id: c.categoryId ?? null,
				device_id: c.deviceId ?? null,
				description: c.description?.trim() || null,
				name: `Заказ на кастомизацию · форма ${blockNumber}`,
				...(linkedServiceIds?.length ? { service_ids: linkedServiceIds } : {}),
				...(guest
					? {
							email: guest.guestEmail.trim(),
							phone: guest.guestPhone?.trim() || undefined,
							fullname: guest.guestName?.trim() || undefined,
						}
					: {}),
			});
			message.success(`Заказ на кастомизацию (форма ${blockNumber}) отправлен`);
			form.resetFields();
		} catch (e) {
			if (e && typeof e === 'object' && 'errorFields' in e) {
				return;
			}
			message.error('Не удалось создать заказ');
		}
	}, [accessToken, blockNumber, form, guestForm, linkedServiceIds]);

	const title =
		blockNumber > 1 ? `Кастомизация устройства · форма ${blockNumber}` : 'Кастомизация устройства';

	return (
		<div className={styles['formBlock']}>
			<CustomizationOrder
				cardTitle={title}
				style={{ alignSelf: 'center', maxWidth: 960, width: '100%', margin: '0 auto' }}
				form={form}
				categoryOptions={categoryOptions}
				deviceOptions={deviceOptions}
			/>
			<Flex
				wrap="wrap"
				gap={12}
				justify="center"
				style={{ marginTop: 16 }}
			>
				<Button
					type="primary"
					size="large"
					onClick={() => void submitCustomization()}
				>
					Отправить эту форму
				</Button>
				<Button
					type="link"
					danger
					onClick={onRemove}
				>
					Удалить форму
				</Button>
			</Flex>
		</div>
	);
}

function MyOrderPageContent(): ReactNode {
	const accessToken = useAuthStore((s) => s.accessToken);
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const screens = Grid.useBreakpoint();
	const isNarrow = !screens.md;

	const [guestForm] = Form.useForm<GuestFormValues>();

	const [printBlockIds, setPrintBlockIds] = useState<string[]>([]);
	const [customBlockIds, setCustomBlockIds] = useState<string[]>([]);
	const [printPrefillByBlockId, setPrintPrefillByBlockId] = useState<Record<string, Partial<D3OrderForm>>>({});
	const [customPrefillByBlockId, setCustomPrefillByBlockId] = useState<
		Record<string, Partial<CustomizationOrderFormValues>>
	>({});
	const [linkedServiceIdsByBlockId, setLinkedServiceIdsByBlockId] = useState<Record<string, number[]>>({});

	const [materialOptions, setMaterialOptions] = useState<{ label: string; value: number }[]>([]);
	const [fillTypeOptions, setFillTypeOptions] = useState<{ label: string; value: number }[]>([]);
	const [deviceOptions, setDeviceOptions] = useState<{ label: string; value: number }[]>([]);
	const [categoryOptions, setCategoryOptions] = useState<{ label: string; value: number }[]>([]);

	useEffect(() => {
		const raw = searchParams.get('fromGallery');
		if (!raw) {
			return;
		}
		const id = Number(raw);
		if (!Number.isFinite(id) || id < 1) {
			message.warning('Некорректная ссылка из галереи');
			router.replace(pathname || '/my-order');
			return;
		}
		let cancelled = false;
		void (async () => {
			try {
				const t = await fetchGalleryOrderTemplate(id, accessToken || undefined);
				if (cancelled) {
					return;
				}
				const newId = newBlockId();
				if (t.orderType === 'print') {
					setPrintPrefillByBlockId({ [newId]: mapGalleryPrintTemplateToForm(t) });
					setPrintBlockIds([newId]);
					setCustomBlockIds([]);
					setCustomPrefillByBlockId({});
				} else {
					setCustomPrefillByBlockId({ [newId]: mapGalleryCustomizationTemplateToForm(t) });
					setCustomBlockIds([newId]);
					setPrintBlockIds([]);
					setPrintPrefillByBlockId({});
				}
				setLinkedServiceIdsByBlockId({});
				router.replace(pathname || '/my-order', { scroll: false });
				message.success('Данные из галереи подставлены в форму');
			} catch {
				if (!cancelled) {
					message.error('Не удалось загрузить образец из галереи');
				}
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [searchParams, accessToken, router, pathname]);

	useEffect(() => {
		if (searchParams.get('fromGallery')) {
			return;
		}
		const raw = searchParams.get('fromService');
		if (!raw) {
			return;
		}
		const id = Number(raw);
		if (!Number.isFinite(id) || id < 1) {
			message.warning('Некорректная ссылка из каталога');
			router.replace(pathname || '/my-order');
			return;
		}
		let cancelled = false;
		void (async () => {
			try {
				const svc = await fetchPublicServiceById(id, undefined, accessToken || undefined);
				if (cancelled) {
					return;
				}
				const newId = newBlockId();
				const kind = (svc.type || '').toLowerCase();
				const isCustomization = kind === 'customization';
				const desc = `Услуга из каталога: «${svc.name}»`;
				if (isCustomization) {
					setCustomPrefillByBlockId({ [newId]: { description: desc } });
					setCustomBlockIds([newId]);
					setPrintBlockIds([]);
					setPrintPrefillByBlockId({});
				} else {
					setPrintPrefillByBlockId({ [newId]: { description: desc } });
					setPrintBlockIds([newId]);
					setCustomBlockIds([]);
					setCustomPrefillByBlockId({});
				}
				setLinkedServiceIdsByBlockId({ [newId]: [id] });
				router.replace(pathname || '/my-order', { scroll: false });
				message.success('Открыта форма заказа по выбранной услуге');
			} catch {
				if (!cancelled) {
					message.error('Не удалось загрузить услугу из каталога');
				}
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [searchParams, accessToken, router, pathname]);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const [mats, fills, devs, cats] = await Promise.all([
					fetchPublicMaterials({ take: 500 }),
					fetchPublicFillTypes({ take: 500 }),
					fetchPublicDevices({ take: 500 }),
					fetchPublicCategories({ take: 500 }),
				]);
				if (cancelled) {
					return;
				}
				setMaterialOptions(mats.records.map((r) => ({ label: r.name, value: r.id })));
				setFillTypeOptions(fills.records.map((r) => ({ label: r.name, value: r.id })));
				setDeviceOptions(devs.records.map((r) => ({ label: r.name, value: r.id })));
				setCategoryOptions(cats.records.map((r) => ({ label: r.name, value: r.id })));
			} catch {
				if (!cancelled) {
					message.warning('Не удалось загрузить справочники для заказа');
				}
			}
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	const dictProps: DictOptions = {
		materialOptions,
		fillTypeOptions,
		deviceOptions,
		categoryOptions,
	};

	const addPrint = () => setPrintBlockIds((prev) => [...prev, newBlockId()]);
	const addCustomization = () => setCustomBlockIds((prev) => [...prev, newBlockId()]);

	const floatingButtons = (
		<Flex
			gap={isNarrow ? 10 : 14}
			wrap="wrap"
			justify="center"
			className={styles['floatingAddInner']}
		>
			<Button
				type="dashed"
				size="large"
				icon={<PlusOutlined />}
				onClick={addPrint}
				className={styles['addActionBtn']}
			>
				Добавить заказ на печать
			</Button>
			<Button
				type="dashed"
				size="large"
				icon={<PlusOutlined />}
				onClick={addCustomization}
				className={styles['addActionBtn']}
			>
				Добавить заказ на кастомизацию
			</Button>
		</Flex>
	);

	return (
		<div className={styles['page']}>
			<Typography.Title
				level={2}
				style={{ textAlign: 'center', marginBottom: 24 }}
			>
				Оформление заказа
			</Typography.Title>

			{!accessToken ? (
				<Card
					className={styles['contactCard']}
					title="Контактные данные"
					variant="borderless"
				>
					<Typography.Paragraph
						type="secondary"
						style={{ marginTop: 0 }}
					>
						Эти поля нужны только без входа в аккаунт. После входа для связи используются email и телефон из
						личного кабинета. Контакты сохраняются между отправками нескольких заказов.
					</Typography.Paragraph>
					<Form<GuestFormValues>
						form={guestForm}
						layout="vertical"
						requiredMark="optional"
					>
						<div className={styles['contactGrid']}>
							<Form.Item
								name="guestEmail"
								label="Эл. почта"
								rules={[{ required: true, type: 'email', message: 'Укажите корректный email' }]}
							>
								<Input
									type="email"
									placeholder="name@example.com"
									autoComplete="email"
								/>
							</Form.Item>
							<Form.Item
								name="guestPhone"
								label="Телефон"
								rules={[{ max: 12, message: 'Не более 12 символов' }]}
							>
								<Input
									placeholder="+7…"
									autoComplete="tel"
								/>
							</Form.Item>
							<Form.Item
								className={styles['contactGridFull']}
								name="guestName"
								label="Как к вам обращаться"
								rules={[{ max: 255, message: 'Не более 255 символов' }]}
							>
								<Input placeholder="Имя или ник" />
							</Form.Item>
						</div>
					</Form>
				</Card>
			) : null}

			<Flex
				vertical
				gap={32}
				className={styles['formsStack']}
			>
				{printBlockIds.map((id, idx) => (
					<PrintOrderSlot
						key={id}
						{...dictProps}
						blockNumber={idx + 1}
						guestForm={guestForm}
						accessToken={accessToken}
						prefill={printPrefillByBlockId[id] ?? null}
						linkedServiceIds={linkedServiceIdsByBlockId[id] ?? null}
						onRemove={() => {
							setPrintBlockIds((prev) => prev.filter((x) => x !== id));
							setPrintPrefillByBlockId((prev) => {
								const next = { ...prev };
								delete next[id];
								return next;
							});
							setLinkedServiceIdsByBlockId((prev) => {
								const next = { ...prev };
								delete next[id];
								return next;
							});
						}}
					/>
				))}
				{customBlockIds.map((id, idx) => (
					<CustomizationOrderSlot
						key={id}
						{...dictProps}
						blockNumber={idx + 1}
						guestForm={guestForm}
						accessToken={accessToken}
						prefill={customPrefillByBlockId[id] ?? null}
						linkedServiceIds={linkedServiceIdsByBlockId[id] ?? null}
						onRemove={() => {
							setCustomBlockIds((prev) => prev.filter((x) => x !== id));
							setCustomPrefillByBlockId((prev) => {
								const next = { ...prev };
								delete next[id];
								return next;
							});
							setLinkedServiceIdsByBlockId((prev) => {
								const next = { ...prev };
								delete next[id];
								return next;
							});
						}}
					/>
				))}
			</Flex>

			<div
				className={styles['floatingAddBar']}
				role="toolbar"
				aria-label="Добавить форму заказа"
			>
				{floatingButtons}
			</div>
		</div>
	);
}

export default function Page(): ReactNode {
	return (
		<Suspense
			fallback={
				<Spin
					size="large"
					style={{ display: 'block', margin: '48px auto' }}
				/>
			}
		>
			<MyOrderPageContent />
		</Suspense>
	);
}
