'use client';

import { InboxOutlined, PictureOutlined } from '@ant-design/icons';
import { Alert, Form, Input, InputNumber, Modal, Select, Typography, Upload, message } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import type { UploadFile } from 'antd/es/upload/interface';
import {
	fetchPublicServiceById,
	requiredRule,
	resolveGatewayAssetUrl,
	type ServiceFileMeta,
	uploadGatewayFile,
} from '@libs/shared';
import { useEffect, useRef, useState } from 'react';
import type { ServiceDto } from '@libs/shared';

export type ServiceGatewayFormValues = {
	name: string;
	price: number;
	type: string;
	file: string;
	cover: string;
	file_ids?: number[];
};

export interface ServiceEditGatewayModalProps {
	open: boolean;
	initial?: ServiceDto | null;
	accessToken: string | undefined;
	onCancel: () => void;
	onSubmit: (values: ServiceGatewayFormValues) => void;
}

export const ServiceEditGatewayModal = (props: ServiceEditGatewayModalProps) => {
	const { accessToken, open, initial, onCancel, onSubmit } = props;
	const [form] = Form.useForm<ServiceGatewayFormValues>();
	const [stlList, setStlList] = useState<UploadFile[]>([]);
	const [coverList, setCoverList] = useState<UploadFile[]>([]);
	const linkedFilesRef = useRef<ServiceFileMeta[]>([]);
	const stlUploadIdRef = useRef<number | undefined>();
	const coverUploadIdRef = useRef<number | undefined>();

	useEffect(() => {
		if (!open) {
			setStlList([]);
			setCoverList([]);
			linkedFilesRef.current = [];
			stlUploadIdRef.current = undefined;
			coverUploadIdRef.current = undefined;
			return;
		}
		if (initial) {
			form.setFieldsValue({
				name: initial.name,
				price: initial.price,
				type: initial.type,
				file: initial.file,
				cover: initial.cover,
			});
			setStlList(
				initial.file
					? [
							{
								uid: 'existing-stl',
								name: initial.file.split('/').pop() || 'model.stl',
								status: 'done',
								url: resolveGatewayAssetUrl(initial.file),
							},
						]
					: [],
			);
			setCoverList(
				initial.cover
					? [
							{
								uid: 'existing-cover',
								name: initial.cover.split('/').pop() || 'cover',
								status: 'done',
								thumbUrl: resolveGatewayAssetUrl(initial.cover),
							},
						]
					: [],
			);
			void (async () => {
				try {
					const detail = await fetchPublicServiceById(initial.id, { include: 'files' }, accessToken);
					linkedFilesRef.current = detail.files ?? [];
				} catch {
					linkedFilesRef.current = [];
					message.warning(
						'Не удалось загрузить привязанные файлы услуги. При частичной замене проверьте связи File_Service в БД.',
					);
				}
			})();
		} else {
			form.setFieldsValue({
				name: '',
				price: 0,
				type: 'print',
				file: '',
				cover: '',
			});
			setStlList([]);
			setCoverList([]);
			linkedFilesRef.current = [];
		}
	}, [open, initial, form, accessToken]);

	const disabledUpload = !accessToken;

	const buildSubmitPayload = (v: ServiceGatewayFormValues): ServiceGatewayFormValues => {
		if (!initial) {
			const ids = [stlUploadIdRef.current, coverUploadIdRef.current].filter(
				(x): x is number => typeof x === 'number' && x > 0,
			);
			return { ...v, file_ids: ids.length ? ids : undefined };
		}
		const replacedStl = stlUploadIdRef.current != null;
		const replacedCover = coverUploadIdRef.current != null;
		if (!replacedStl && !replacedCover) {
			return v;
		}
		const lf = linkedFilesRef.current;
		if (lf.length === 0) {
			const ids = [stlUploadIdRef.current, coverUploadIdRef.current].filter(
				(x): x is number => typeof x === 'number' && x > 0,
			);
			return { ...v, file_ids: ids.length ? ids : undefined };
		}
		let ids = lf.map((f) => f.id);
		if (replacedStl) {
			ids = ids.filter((id) => !lf.some((f) => f.id === id && f.type === 'stl'));
			ids.push(stlUploadIdRef.current!);
		}
		if (replacedCover) {
			ids = ids.filter((id) => !lf.some((f) => f.id === id && f.type === 'cover'));
			ids.push(coverUploadIdRef.current!);
		}
		return { ...v, file_ids: [...new Set(ids)] };
	};

	return (
		<Modal
			open={open}
			title={initial ? 'Редактирование услуги' : 'Новая услуга'}
			onCancel={onCancel}
			onOk={() => form.submit()}
			okText="Сохранить"
			width={680}
		>
			{disabledUpload ? (
				<Alert
					type="warning"
					showIcon
					style={{ marginBottom: 16 }}
					message="Войдите как модератор, чтобы загружать файлы на сервер."
				/>
			) : null}
			<Form<ServiceGatewayFormValues>
				form={form}
				layout="vertical"
				onFinish={(v) => onSubmit(buildSubmitPayload(v))}
			>
				<FormItem
					name="name"
					label="Название"
					rules={[requiredRule]}
				>
					<Input />
				</FormItem>
				<FormItem
					name="price"
					label="Цена"
					rules={[requiredRule]}
				>
					<InputNumber
						style={{ width: '100%' }}
						min={0}
					/>
				</FormItem>
				<FormItem
					name="type"
					label="Тип"
					rules={[requiredRule]}
				>
					<Select
						options={[
							{ value: 'print', label: '3D-печать' },
							{ value: 'customization', label: 'Кастомизация' },
						]}
					/>
				</FormItem>

				<FormItem
					name="file"
					label="STL-модель"
					extra="Файл .stl — значение поля file у услуги (путь в uploads)."
					rules={[{ required: true, message: 'Загрузите STL' }]}
				>
					<Upload.Dragger
						name="stl"
						maxCount={1}
						disabled={disabledUpload}
						accept=".stl,.STL,model/stl"
						fileList={stlList}
						onRemove={() => {
							setStlList([]);
							form.setFieldsValue({ file: '' });
							stlUploadIdRef.current = undefined;
							return true;
						}}
						customRequest={async (options) => {
							const raw = options.file as File & { originFileObj?: File };
							const file = raw instanceof File ? raw : raw?.originFileObj;
							if (!file || !accessToken) {
								options.onError?.(new Error('no file'));
								return;
							}
							const name = (file as File).name?.toLowerCase() ?? '';
							if (!name.endsWith('.stl')) {
								message.error('Нужен файл с расширением .stl');
								options.onError?.(new Error('not stl'));
								return;
							}
							try {
								const meta = await uploadGatewayFile(accessToken, file, {
									type: 'stl',
									purpose: 'service',
								});
								stlUploadIdRef.current = meta.id;
								form.setFieldsValue({ file: meta.path });
								setStlList([
									{
										uid: String(meta.id),
										name: (file as File).name,
										status: 'done',
										url: resolveGatewayAssetUrl(meta.path),
									},
								]);
								options.onSuccess?.(meta, new XMLHttpRequest());
							} catch {
								message.error('Не удалось загрузить STL');
								options.onError?.(new Error('upload'));
							}
						}}
					>
						<p className="ant-upload-drag-icon">
							<InboxOutlined />
						</p>
						<p className="ant-upload-text">Перетащите STL сюда или выберите файл</p>
					</Upload.Dragger>
				</FormItem>

				<FormItem
					name="cover"
					label="Обложка (превью)"
					extra="Изображение — поле cover (путь в uploads)."
					rules={[{ required: true, message: 'Загрузите обложку' }]}
				>
					<Upload.Dragger
						name="coverImg"
						maxCount={1}
						disabled={disabledUpload}
						accept="image/jpeg,image/png,image/webp,image/gif"
						listType="picture-card"
						fileList={coverList}
						onRemove={() => {
							setCoverList([]);
							form.setFieldsValue({ cover: '' });
							coverUploadIdRef.current = undefined;
							return true;
						}}
						customRequest={async (options) => {
							const raw = options.file as File & { originFileObj?: File };
							const file = raw instanceof File ? raw : raw?.originFileObj;
							if (!file || !accessToken) {
								options.onError?.(new Error('no file'));
								return;
							}
							try {
								const meta = await uploadGatewayFile(accessToken, file, {
									type: 'cover',
									purpose: 'service',
								});
								coverUploadIdRef.current = meta.id;
								form.setFieldsValue({ cover: meta.path });
								setCoverList([
									{
										uid: String(meta.id),
										name: (file as File).name,
										status: 'done',
										thumbUrl: resolveGatewayAssetUrl(meta.path),
									},
								]);
								options.onSuccess?.(meta, new XMLHttpRequest());
							} catch {
								message.error('Не удалось загрузить обложку');
								options.onError?.(new Error('upload'));
							}
						}}
					>
						<p className="ant-upload-drag-icon">
							<PictureOutlined />
						</p>
						<p className="ant-upload-text">Перетащите изображение обложки</p>
					</Upload.Dragger>
				</FormItem>

				<Typography.Paragraph
					type="secondary"
					style={{ marginBottom: 0, fontSize: 12 }}
				>
					После загрузки в БД создаются записи <Typography.Text code>File</Typography.Text> и при сохранении услуги
					связи <Typography.Text code>File_Service</Typography.Text> (поле <Typography.Text code>file_ids</Typography.Text>).
				</Typography.Paragraph>
			</Form>
		</Modal>
	);
};
