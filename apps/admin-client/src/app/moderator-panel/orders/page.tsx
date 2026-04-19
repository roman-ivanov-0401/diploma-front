'use client';

import { DeleteOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useCallback, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { ConfirmDeleteModal } from '../../../flow';
import { OrderForm, OrderRow } from '../../../orders/model';
import { AddEditOrderModal } from '../../../orders/view/AddEditOrderModal';
import { deleteOrder, listOrders, type OrderDto } from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';
import type { UploadFile } from 'antd';

function mapOrder(o: OrderDto): OrderRow {
	const placeholderFile: UploadFile = { uid: `o-${o.id}`, name: '—', status: 'done' };
	const userName =
		o.user_fullname?.trim() ||
		o.guest_fullname?.trim() ||
		(o.user_id != null ? `Пользователь #${o.user_id}` : 'Гость');
	const email = o.user_email ?? o.guest_email ?? '—';
	const phone = o.user_phone ?? o.guest_phone ?? '—';
	const status = o.status_name ?? (o.status_id != null ? `Статус #${o.status_id}` : '—');
	const materialName = o.material_name ?? (o.material_id != null ? `#${o.material_id}` : '—');
	const fillTypeName = o.fill_type_name ?? (o.fill_type_id != null ? `#${o.fill_type_id}` : '—');
	const categoryName = o.category_name ?? (o.category_id != null ? `#${o.category_id}` : '—');
	const deviceName = o.device_name ?? (o.device_id != null ? `#${o.device_id}` : '—');
	return {
		id: o.id,
		file: placeholderFile,
		type: o.type === 'customization' ? 'customization' : 'print',
		xSize: o.length ?? 0,
		ySize: o.width ?? 0,
		zSize: o.height ?? 0,
		wallThickness: o.wall_thickness ?? 0,
		userName,
		email,
		phone,
		status,
		materialId: o.material_id ?? 0,
		materialName,
		layerThickness: o.layer_thickness ?? 0,
		fillingDensity: o.filling_density ?? 0,
		fillType: o.fill_type_id ?? 0,
		fillTypeName,
		speed: o.speed ?? 0,
		color: o.color ?? '#000000',
		categoryName,
		categoryId: o.category_id ?? 0,
		deviceId: o.device_id ?? 0,
		deviceName,
		attachments: [],
		description: o.description ?? '',
		creationDate: dayjs(o.created_at),
		completionDate: o.completed_at ? dayjs(o.completed_at) : dayjs(o.created_at),
	};
}

const Page = () => {
	const accessToken = useAuthStore((s) => s.accessToken);
	const [rows, setRows] = useState<OrderRow[]>([]);
	const [loading, setLoading] = useState(false);
	const [isAddEditFormShown, setIsAddEditFormShown] = useState(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState(false);
	const [selectedOrder, setSelectedOrder] = useState<OrderRow>();
	const [deleteTarget, setDeleteTarget] = useState<OrderRow>();

	const load = useCallback(async () => {
		if (!accessToken) {
			setRows([]);
			return;
		}
		setLoading(true);
		try {
			const res = await listOrders(accessToken, { take: 500 });
			setRows(res.records.map(mapOrder));
		} catch {
			message.error('Не удалось загрузить заказы');
		} finally {
			setLoading(false);
		}
	}, [accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const columns: ColumnsType<OrderRow> = [
		{ dataIndex: 'id', title: 'ID', width: 100 },
		{
			title: 'Дата поступления',
			render: (_, record) => record.creationDate.format('DD.MM.YYYY'),
		},
		{
			title: 'Дата выполнения',
			render: (_, record) => record.completionDate.format('DD.MM.YYYY'),
		},
		{
			title: 'Пользователь',
			render: (_, r) => `${r.userName} (${r.email} / ${r.phone})`,
		},
		{ title: 'Статус', dataIndex: 'status' },
		{
			title: 'Действия',
			width: 120,
			render: (_, record) => (
				<Flex gap={8}>
					<Button
						icon={<EyeOutlined />}
						onClick={() => {
							setSelectedOrder(record);
							setIsAddEditFormShown(true);
						}}
					/>
					<Button
						icon={<DeleteOutlined />}
						danger
						onClick={() => {
							setDeleteTarget(record);
							setIsDeleteModalShown(true);
						}}
					/>
				</Flex>
			),
		},
	];

	const handleEditModalConfirm = (_form: OrderForm) => {
		setIsAddEditFormShown(false);
	};

	const onDelete = async () => {
		if (!accessToken || !deleteTarget) {
			return;
		}
		try {
			await deleteOrder(accessToken, deleteTarget.id);
			message.success('Удалено');
			setIsDeleteModalShown(false);
			setDeleteTarget(undefined);
			await load();
		} catch {
			message.error('Ошибка удаления');
		}
	};

	return (
		<Flex
			style={{ width: '100%', padding: '16px' }}
			vertical
			gap={16}
		>
			<Button
				style={{ alignSelf: 'end' }}
				type="primary"
				onClick={() => void load()}
			>
				<PlusOutlined />
				Обновить
			</Button>
			<Table
				rowKey={(r) => r.id}
				columns={columns}
				dataSource={rows}
				loading={loading}
				style={{ width: '100%' }}
			/>
			<ConfirmDeleteModal
				open={isDeleteModalShown}
				onCancel={() => setIsDeleteModalShown(false)}
				onConfirm={() => void onDelete()}
			/>
			<AddEditOrderModal
				open={isAddEditFormShown}
				onCancel={() => setIsAddEditFormShown(false)}
				onConfirm={handleEditModalConfirm}
				onCoverUploaded={() => void load()}
				selectedOrder={selectedOrder}
			/>
		</Flex>
	);
};

export default Page;
