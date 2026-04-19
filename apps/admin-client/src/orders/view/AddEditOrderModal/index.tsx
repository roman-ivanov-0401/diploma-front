'use client';

import { Button, ColorPicker, Form, InputNumber, Modal, Select, Typography, Upload, message } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import type { OrderForm, OrderRow } from '../../model';
import Title from 'antd/es/typography/Title';
import TextArea from 'antd/es/input/TextArea';
import { PlusOutlined, UploadOutlined } from '@ant-design/icons';
import { useCallback, useEffect, useMemo } from 'react';
import { uploadOrderCompletedGalleryCover } from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';

export interface AddEditOrderModalProps {
	open: boolean;
	selectedOrder?: OrderRow;

	onConfirm: (form: OrderForm) => void;
	onCancel: () => void;
	/** После успешной загрузки обложки галереи (например, обновить список заказов). */
	onCoverUploaded?: () => void;
}

function isCompletedGalleryStatus(status: string | undefined): boolean {
	if (!status) {
		return false;
	}
	return status === 'Завершен' || status === 'Завершён';
}

export const AddEditOrderModal = (props: AddEditOrderModalProps) => {
	const { onCancel, onCoverUploaded, open, selectedOrder } = props;
	const accessToken = useAuthStore((s) => s.accessToken);

	const [printForm] = Form.useForm<Record<string, unknown>>();
	const [customForm] = Form.useForm<Record<string, unknown>>();

	const materialOptions = useMemo(
		() =>
			selectedOrder && selectedOrder.materialId
				? [{ label: selectedOrder.materialName, value: selectedOrder.materialId }]
				: [],
		[selectedOrder],
	);

	const fillTypeOptions = useMemo(
		() =>
			selectedOrder && selectedOrder.fillType
				? [{ label: selectedOrder.fillTypeName, value: selectedOrder.fillType }]
				: [],
		[selectedOrder],
	);

	const categoryOptions = useMemo(
		() =>
			selectedOrder && selectedOrder.categoryId
				? [{ label: selectedOrder.categoryName, value: selectedOrder.categoryId }]
				: [],
		[selectedOrder],
	);

	const deviceOptions = useMemo(
		() =>
			selectedOrder && selectedOrder.deviceId
				? [{ label: selectedOrder.deviceName, value: selectedOrder.deviceId }]
				: [],
		[selectedOrder],
	);

	const applyPrintValues = useCallback(() => {
		if (!selectedOrder || selectedOrder.type !== 'print') {
			return;
		}
		printForm.setFieldsValue({
			xSize: selectedOrder.xSize,
			ySize: selectedOrder.ySize,
			zSize: selectedOrder.zSize,
			wallThickness: selectedOrder.wallThickness,
			materialId: selectedOrder.materialId || undefined,
			layerThickness: selectedOrder.layerThickness,
			fillingDensity: selectedOrder.fillingDensity,
			fillType: selectedOrder.fillType || undefined,
			speed: selectedOrder.speed,
			color: selectedOrder.color,
			description: selectedOrder.description,
		});
	}, [printForm, selectedOrder]);

	const applyCustomValues = useCallback(() => {
		if (!selectedOrder || selectedOrder.type !== 'customization') {
			return;
		}
		customForm.setFieldsValue({
			categoryId: selectedOrder.categoryId || undefined,
			deviceId: selectedOrder.deviceId || undefined,
			description: selectedOrder.description,
		});
	}, [customForm, selectedOrder]);

	useEffect(() => {
		if (!open) {
			printForm.resetFields();
			customForm.resetFields();
			return;
		}
		if (!selectedOrder) {
			printForm.resetFields();
			customForm.resetFields();
			return;
		}
		if (selectedOrder.type === 'print') {
			customForm.resetFields();
			applyPrintValues();
		} else {
			printForm.resetFields();
			applyCustomValues();
		}
	}, [open, selectedOrder, applyPrintValues, applyCustomValues, printForm, customForm]);

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title={selectedOrder ? `Заказ #${selectedOrder.id}` : 'Добавление записи'}
			width={900}
			footer={null}
		>
			{selectedOrder && (
				<Typography.Paragraph
					type="secondary"
					style={{ marginBottom: 12 }}
				>
					Статус: <Typography.Text strong>{selectedOrder.status}</Typography.Text>
				</Typography.Paragraph>
			)}
			{selectedOrder && isCompletedGalleryStatus(selectedOrder.status) && accessToken && (
				<div style={{ marginBottom: 20 }}>
					<Title level={5}>Обложка для галереи</Title>
					<Upload
						accept="image/jpeg,image/png,image/webp,image/gif"
						maxCount={1}
						showUploadList
						customRequest={async (options) => {
							const { file, onError, onSuccess } = options;
							const raw = file as File & { originFileObj?: File };
							const blob = raw instanceof Blob ? raw : raw?.originFileObj;
							if (!blob) {
								onError?.(new Error('no file'));
								return;
							}
							const name =
								raw instanceof File
									? raw.name
									: typeof raw.name === 'string'
										? raw.name
										: 'cover.jpg';
							try {
								await uploadOrderCompletedGalleryCover(accessToken, selectedOrder.id, blob, name);
								onSuccess?.({}, new XMLHttpRequest());
								message.success('Обложка для галереи сохранена');
								onCoverUploaded?.();
							} catch {
								onError?.(new Error('upload failed'));
								message.error('Не удалось загрузить изображение (нужен статус «Завершен» и права модератора)');
							}
						}}
					>
						<Button icon={<UploadOutlined />}>Загрузить изображение</Button>
					</Upload>
				</div>
			)}
			{selectedOrder?.type === 'print' && (
				<>
					<Title level={4}>Заказ на 3D-печать</Title>
					<Form
						form={printForm}
						labelCol={{ span: 6 }}
					>
						<FormItem
							label="Длина"
							name="xSize"
						>
							<InputNumber
								style={{ width: '100%' }}
								disabled
							/>
						</FormItem>
						<FormItem
							label="Ширина"
							name="ySize"
						>
							<InputNumber
								style={{ width: '100%' }}
								disabled
							/>
						</FormItem>
						<FormItem
							label="Высота"
							name="zSize"
						>
							<InputNumber
								style={{ width: '100%' }}
								disabled
							/>
						</FormItem>
						<FormItem
							label="Толщина стенок"
							name="wallThickness"
						>
							<InputNumber
								style={{ width: '100%' }}
								disabled
							/>
						</FormItem>
						<FormItem
							label="Материал"
							name="materialId"
						>
							<Select
								disabled
								options={materialOptions}
							/>
						</FormItem>
						<FormItem
							name="layerThickness"
							label="Толщина слоя"
						>
							<InputNumber
								style={{ width: '100%' }}
								disabled
							/>
						</FormItem>
						<FormItem
							name="fillingDensity"
							label="Плотность заполнения"
						>
							<InputNumber
								style={{ width: '100%' }}
								disabled
							/>
						</FormItem>
						<FormItem
							name="fillType"
							label="Тип заливки"
						>
							<Select
								disabled
								options={fillTypeOptions}
							/>
						</FormItem>
						<FormItem
							name="speed"
							label="Скорость"
						>
							<InputNumber
								style={{ width: '100%' }}
								disabled
							/>
						</FormItem>
						<FormItem
							name="color"
							label="Цвет"
							getValueFromEvent={(c) =>
								c && typeof c === 'object' && 'toHexString' in c && typeof c.toHexString === 'function'
									? (c as { toHexString: () => string }).toHexString()
									: c
							}
						>
							<ColorPicker
								showText={(color) => <span>({color.toHexString()})</span>}
								disabled
							/>
						</FormItem>
						<FormItem
							name="description"
							label="Дополнительное описание"
						>
							<TextArea
								placeholder="Описание..."
								disabled
							/>
						</FormItem>
					</Form>
				</>
			)}
			{selectedOrder?.type === 'customization' && (
				<>
					<Title level={4}>Кастомизация устройства</Title>
					<Form
						form={customForm}
						labelCol={{ span: 6 }}
					>
						<FormItem
							name="categoryId"
							label="Категория"
						>
							<Select
								options={categoryOptions}
								disabled
							/>
						</FormItem>
						<FormItem
							name="deviceId"
							label="Устройство"
						>
							<Select
								options={deviceOptions}
								disabled
							/>
						</FormItem>
						<FormItem
							name="attachments"
							label="Приложения"
						>
							<Upload
								multiple
								disabled
							>
								<Button disabled>
									<PlusOutlined /> Прикрепить файлы
								</Button>
							</Upload>
						</FormItem>
						<FormItem
							name="description"
							label="Дополнительное описание"
						>
							<TextArea
								placeholder="Описание..."
								disabled
							/>
						</FormItem>
					</Form>
				</>
			)}
		</Modal>
	);
};
