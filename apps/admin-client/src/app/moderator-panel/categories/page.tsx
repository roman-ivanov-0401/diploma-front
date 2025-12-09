'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { DeviceForm, DeviceRow } from '../../../devices/model';
import { AddEditCategoryModal } from '../../../categories';
import { CategoryRow } from '../../../categories/model';

function generateRandomString(length: number) {
	const characters = '0123456789';
	let result = '';
	for (let i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * characters.length));
	}
	return Number(result);
}

const realNames = [
	'FDM‑печать',
	'Фотополимерная печать',
	'Печать по готовой 3D‑модели',
	'Сопровождение проекта',
	'Полный цикл «под ключ»',
	'Базовая обработка',
	'Расширенная обработка',
	'Презентационное оформление',
	'Быстрая печать',
	'Срочная печать',
];

const dataSource: CategoryRow[] = Array.from({ length: 40 }, (_, i) => i).map((index) => ({
	id: generateRandomString(10),
	name: realNames[index % realNames.length],
	parent_category_id: 1,
	parent_category_name: '3D-печать',
}));

const Page = () => {
	const [isAddEditFormShown, setIsAddEditFormShown] = useState<boolean>(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState<boolean>(false);
	const [selectedCategory, setSelectedCategory] = useState<CategoryRow>();

	const columns: ColumnsType<CategoryRow> = [
		{
			dataIndex: 'id',
			title: 'ID',
			width: 100,
		},
		{
			dataIndex: 'name',
			title: 'Название',
		},
		{
			dataIndex: 'parent_category_name',
			title: 'Родительская категория',
		},
		{
			title: 'Действия',
			width: 80,
			render: (_, record) => (
				<Flex gap={8}>
					<Button
						icon={<EditOutlined />}
						onClick={() => handleEditButtonClick(record)}
					/>
					<Button
						icon={<DeleteOutlined />}
						danger
						onClick={() => handleDeleteButtonClick(record)}
					/>
				</Flex>
			),
		},
	];

	const handleDeleteButtonClick = (device: DeviceRow) => {
		setIsDeleteModalShown(true);
	};

	const handleDeleteModalCancel = () => {
		setIsDeleteModalShown(false);
	};

	const handleDeleteModalConfirm = () => {
		setIsDeleteModalShown(true);
	};

	const handleAddButtonClick = () => {
		setIsAddEditFormShown(true);
	};

	const handleEditButtonClick = (category: CategoryRow) => {
		setIsAddEditFormShown(true);
		setSelectedCategory(category);
	};

	const handleEditModalCancel = () => {
		setIsAddEditFormShown(false);
	};

	const handleEditModalConfirm = (form: DeviceForm) => {
		setIsAddEditFormShown(false);
	};

	return (
		<Flex
			style={{ width: '100%', padding: '16px' }}
			vertical
			gap={16}
		>
			<Button
				style={{ alignSelf: 'end' }}
				onClick={handleAddButtonClick}
				type="primary"
			>
				<PlusOutlined />
				Добавить
			</Button>
			<Table
				rowKey={(record) => record.id}
				columns={columns}
				dataSource={dataSource}
				style={{ width: '100%' }}
			/>

			<ConfirmDeleteModal
				open={isDeleteModalShown}
				onCancel={handleDeleteModalCancel}
				onConfirm={handleDeleteModalConfirm}
			/>

			<AddEditCategoryModal
				open={isAddEditFormShown}
				onCancel={handleEditModalCancel}
				onConfirm={handleEditModalConfirm}
				selectedCategory={selectedCategory}
			/>
		</Flex>
	);
};

export default Page;
