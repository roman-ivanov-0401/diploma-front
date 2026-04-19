'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useCallback, useEffect, useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { FillTypeRow, FillTypeForm } from '../../../fillTypes/model';
import { AddEditFillTypeModal } from '../../../fillTypes';
import { moderatorCreate, moderatorDelete, moderatorList, moderatorPatch, type ModeratorResource } from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';

const RESOURCE: ModeratorResource = 'fill-types';

const Page = () => {
	const accessToken = useAuthStore((s) => s.accessToken);
	const [rows, setRows] = useState<FillTypeRow[]>([]);
	const [loading, setLoading] = useState(false);
	const [isAddEditFormShown, setIsAddEditFormShown] = useState(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState(false);
	const [selected, setSelected] = useState<FillTypeRow>();
	const [deleteTarget, setDeleteTarget] = useState<FillTypeRow>();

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
			message.error('Не удалось загрузить типы заполнения');
		} finally {
			setLoading(false);
		}
	}, [accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const columns: ColumnsType<FillTypeRow> = [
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

	const onSave = async (form: FillTypeForm) => {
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
			<AddEditFillTypeModal
				open={isAddEditFormShown}
				onCancel={() => {
					setIsAddEditFormShown(false);
					setSelected(undefined);
				}}
				onConfirm={(f) => void onSave(f)}
				selectedFillType={selected}
			/>
		</Flex>
	);
};

export default Page;
