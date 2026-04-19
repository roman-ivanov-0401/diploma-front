'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useCallback, useEffect, useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { MaterialForm, MaterialRow } from '../../../materials/model';
import { AddEditMaterialModal } from '../../../materials';
import { moderatorCreate, moderatorDelete, moderatorList, moderatorPatch, type ModeratorResource } from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';

const RESOURCE: ModeratorResource = 'materials';

const Page = () => {
	const accessToken = useAuthStore((s) => s.accessToken);
	const [rows, setRows] = useState<MaterialRow[]>([]);
	const [loading, setLoading] = useState(false);
	const [isAddEditFormShown, setIsAddEditFormShown] = useState(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState(false);
	const [selected, setSelected] = useState<MaterialRow>();
	const [deleteTarget, setDeleteTarget] = useState<MaterialRow>();

	const load = useCallback(async () => {
		if (!accessToken) {
			setRows([]);
			return;
		}
		setLoading(true);
		try {
			const res = await moderatorList<{ id: number; name: string }>(accessToken, RESOURCE, { take: 1000 });
			setRows(res.records);
		} catch {
			message.error('Не удалось загрузить материалы');
		} finally {
			setLoading(false);
		}
	}, [accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const columns: ColumnsType<MaterialRow> = [
		{ dataIndex: 'id', title: 'ID', width: 100 },
		{ dataIndex: 'name', title: 'Название' },
		{
			title: 'Действия',
			width: 120,
			render: (_, record) => (
				<Flex gap={8}>
					<Button
						icon={<EditOutlined />}
						onClick={() => {
							setSelected(record);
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

	const onSave = async (form: MaterialForm) => {
		if (!accessToken) {
			return;
		}
		try {
			if (selected) {
				await moderatorPatch(accessToken, RESOURCE, selected.id, { name: form.name });
			} else {
				await moderatorCreate(accessToken, RESOURCE, { name: form.name });
			}
			message.success('Сохранено');
			setIsAddEditFormShown(false);
			setSelected(undefined);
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
			await moderatorDelete(accessToken, RESOURCE, deleteTarget.id);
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
				onClick={() => {
					setSelected(undefined);
					setIsAddEditFormShown(true);
				}}
				type="primary"
			>
				<PlusOutlined />
				Добавить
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
			<AddEditMaterialModal
				open={isAddEditFormShown}
				onCancel={() => {
					setIsAddEditFormShown(false);
					setSelected(undefined);
				}}
				onConfirm={(f) => void onSave(f)}
				selectedMaterial={selected}
			/>
		</Flex>
	);
};

export default Page;
