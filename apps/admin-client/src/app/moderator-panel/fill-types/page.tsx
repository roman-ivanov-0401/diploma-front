'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { FillTypeRow, FillTypeForm } from '../../../fillTypes/model';
import { AddEditFillTypeModal } from '../../../fillTypes';

function generateRandomString(length: number) {
	const characters = '0123456789';
	let result = '';
	for (let i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * characters.length));
	}
	return Number(result);
}

const realNames = [
	'Линейное',
	'Прямоугольная решетка',
	'Треугольная решётка',
	'Шестиугольное',
	'Гироид',
	'Кубическое',
	'Кубическое под напряжением',
	'Концентрическое',
	'Зигзаг',
	'Крестообразное',
];

const dataSource: FillTypeRow[] = Array.from({ length: 40 }, (_, i) => i).map((index) => ({
	id: generateRandomString(10),
	name: realNames[index % realNames.length],
}));

const Page = () => {
	const [isAddEditFormShown, setIsAddEditFormShown] = useState<boolean>(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState<boolean>(false);
	const [selectedDevice, setSelectedDevice] = useState<FillTypeRow>();

	const columns: ColumnsType<FillTypeRow> = [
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

	const handleDeleteButtonClick = (fillType: FillTypeRow) => {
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

	const handleEditButtonClick = (device: FillTypeRow) => {
		setIsAddEditFormShown(true);
		setSelectedDevice(device);
	};

	const handleEditModalCancel = () => {
		setIsAddEditFormShown(false);
	};

	const handleEditModalConfirm = (form: FillTypeForm) => {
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
				columns={columns}
				dataSource={dataSource}
				style={{ width: '100%' }}
			/>

			<ConfirmDeleteModal
				open={isDeleteModalShown}
				onCancel={handleDeleteModalCancel}
				onConfirm={handleDeleteModalConfirm}
			/>

			<AddEditFillTypeModal
				open={isAddEditFormShown}
				onCancel={handleEditModalCancel}
				onConfirm={handleEditModalConfirm}
				selectedDevice={selectedDevice}
			/>
		</Flex>
	);
};

export default Page;
