'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useCallback, useEffect, useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import {
	deleteModeratorService,
	createModeratorService,
	listServicesPublic,
	patchModeratorService,
	type ServiceDto,
} from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';
import { ServiceEditGatewayModal, type ServiceGatewayFormValues } from '../../../services';

const Page = () => {
	const accessToken = useAuthStore((s) => s.accessToken);
	const [rows, setRows] = useState<ServiceDto[]>([]);
	const [total, setTotal] = useState(0);
	const [loading, setLoading] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);
	const [selected, setSelected] = useState<ServiceDto | null>(null);
	const [deleteTarget, setDeleteTarget] = useState<ServiceDto | null>(null);
	const [deleteOpen, setDeleteOpen] = useState(false);

	const load = useCallback(async () => {
		setLoading(true);
		try {
			const res = await listServicesPublic({ take: 500 }, accessToken || undefined);
			setRows(res.records);
			setTotal(res.total);
		} catch {
			message.error('Не удалось загрузить услуги');
		} finally {
			setLoading(false);
		}
	}, [accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const columns: ColumnsType<ServiceDto> = [
		{ dataIndex: 'id', title: 'ID', width: 80 },
		{ dataIndex: 'name', title: 'Название' },
		{
			title: 'Тип',
			render: (_, r) => (r.type === 'customization' ? 'Кастомизация' : '3D-печать'),
		},
		{
			title: 'Цена',
			render: (_, r) => `${r.price}₽`,
		},
		{
			title: 'Действия',
			width: 120,
			render: (_, record) => (
				<Flex gap={8}>
					<Button
						icon={<EditOutlined />}
						onClick={() => {
							setSelected(record);
							setModalOpen(true);
						}}
					/>
					<Button
						icon={<DeleteOutlined />}
						danger
						onClick={() => {
							setDeleteTarget(record);
							setDeleteOpen(true);
						}}
					/>
				</Flex>
			),
		},
	];

	const onSubmit = async (v: ServiceGatewayFormValues) => {
		if (!accessToken) {
			message.warning('Нужна авторизация модератора');
			return;
		}
		try {
			if (selected) {
				await patchModeratorService(accessToken, selected.id, {
					name: v.name,
					price: v.price,
					type: v.type,
					file: v.file,
					cover: v.cover,
					...(v.file_ids != null ? { file_ids: v.file_ids } : {}),
				});
			} else {
				await createModeratorService(accessToken, {
					name: v.name,
					price: v.price,
					type: v.type,
					file: v.file,
					cover: v.cover,
					...(v.file_ids != null && v.file_ids.length > 0 ? { file_ids: v.file_ids } : {}),
				});
			}
			message.success('Сохранено');
			setModalOpen(false);
			setSelected(null);
			await load();
		} catch {
			message.error('Ошибка сохранения');
		}
	};

	const onDelete = async () => {
		if (!accessToken || !deleteTarget) {
			return;
		}
		try {
			await deleteModeratorService(accessToken, deleteTarget.id);
			message.success('Удалено');
			setDeleteOpen(false);
			setDeleteTarget(null);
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
				onClick={() => {
					setSelected(null);
					setModalOpen(true);
				}}
			>
				<PlusOutlined />
				Добавить
			</Button>
			<Table
				rowKey={(r) => r.id}
				columns={columns}
				dataSource={rows}
				loading={loading}
				pagination={{ total, pageSize: 500, hideOnSinglePage: true }}
				style={{ width: '100%' }}
			/>
			<ServiceEditGatewayModal
				open={modalOpen}
				initial={selected}
				accessToken={accessToken}
				onCancel={() => {
					setModalOpen(false);
					setSelected(null);
				}}
				onSubmit={(v) => void onSubmit(v)}
			/>
			<ConfirmDeleteModal
				open={deleteOpen}
				onCancel={() => setDeleteOpen(false)}
				onConfirm={() => void onDelete()}
			/>
		</Flex>
	);
};

export default Page;
