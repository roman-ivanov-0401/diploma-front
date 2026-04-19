'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { AddEditCategoryModal } from '../../../categories';
import { CategoryForm, CategoryRow } from '../../../categories/model';
import {
	moderatorCreate,
	moderatorDelete,
	moderatorList,
	moderatorPatch,
	type ModeratorResource,
} from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';

const RESOURCE: ModeratorResource = 'categories';

const Page = () => {
	const accessToken = useAuthStore((s) => s.accessToken);

	const [rows, setRows] = useState<CategoryRow[]>([]);
	const [loading, setLoading] = useState(false);
	const [isAddEditFormShown, setIsAddEditFormShown] = useState(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState(false);
	const [selectedCategory, setSelectedCategory] = useState<CategoryRow>();
	const [deleteTarget, setDeleteTarget] = useState<CategoryRow>();

	const load = useCallback(async () => {
		if (!accessToken) {
			setRows([]);
			return;
		}
		setLoading(true);
		try {
			const res = await moderatorList<{ id: number; name: string; parent_category_id: number | null }>(
				accessToken,
				RESOURCE,
				{ take: 1000 },
			);
			const idToName = new Map(res.records.map((r) => [r.id, r.name]));
			setRows(
				res.records.map((r) => ({
					id: r.id,
					name: r.name,
					parent_category_id: r.parent_category_id,
					parent_category_name:
						r.parent_category_id != null ? idToName.get(r.parent_category_id) ?? '—' : '—',
				})),
			);
		} catch {
			message.error('Не удалось загрузить категории');
		} finally {
			setLoading(false);
		}
	}, [accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const parentOptions = useMemo(
		() =>
			rows
				.filter((r) => !selectedCategory || r.id !== selectedCategory.id)
				.map((r) => ({ value: r.id, label: r.name })),
		[rows, selectedCategory],
	);

	const columns: ColumnsType<CategoryRow> = [
		{ dataIndex: 'id', title: 'ID', width: 100 },
		{ dataIndex: 'name', title: 'Название' },
		{ dataIndex: 'parent_category_name', title: 'Родительская категория' },
		{
			title: 'Действия',
			width: 120,
			render: (_, record) => (
				<Flex gap={8}>
					<Button
						icon={<EditOutlined />}
						onClick={() => {
							setSelectedCategory(record);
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

	const handleEditModalConfirm = async (form: CategoryForm) => {
		if (!accessToken) {
			return;
		}
		try {
			if (selectedCategory) {
				await moderatorPatch(accessToken, RESOURCE, selectedCategory.id, {
					name: form.name,
					parent_category_id: form.parent_category_id,
				});
			} else {
				await moderatorCreate(accessToken, RESOURCE, {
					name: form.name,
					parent_category_id: form.parent_category_id,
				});
			}
			message.success('Сохранено');
			setIsAddEditFormShown(false);
			setSelectedCategory(undefined);
			await load();
		} catch {
			message.error('Ошибка сохранения');
		}
	};

	const handleDeleteModalConfirm = async () => {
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
					setSelectedCategory(undefined);
					setIsAddEditFormShown(true);
				}}
				type="primary"
			>
				<PlusOutlined />
				Добавить
			</Button>
			<Table
				rowKey={(record) => record.id}
				columns={columns}
				dataSource={rows}
				loading={loading}
				style={{ width: '100%' }}
			/>

			<ConfirmDeleteModal
				open={isDeleteModalShown}
				onCancel={() => setIsDeleteModalShown(false)}
				onConfirm={() => void handleDeleteModalConfirm()}
			/>

			<AddEditCategoryModal
				open={isAddEditFormShown}
				onCancel={() => {
					setIsAddEditFormShown(false);
					setSelectedCategory(undefined);
				}}
				onConfirm={(f) => void handleEditModalConfirm(f)}
				selectedCategory={selectedCategory}
				parentOptions={parentOptions}
			/>
		</Flex>
	);
};

export default Page;
