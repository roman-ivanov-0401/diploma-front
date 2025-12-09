'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { ServiceForm, ServiceRow } from '../../../services/model';
import { AddEditServiceModal } from '../../../services';

const dataSource: ServiceRow[] = Array.from({ length: 40 }, (_, i) => i).map((index) => ({
	id: index,

	type: index % 2 ? 'customization' : 'print',
	attachments: [],
	cover: '/service.jpg',
	description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit dolor iure amet nisi tenetur saepe',
	name: `Услуга №${index + 1}`,

	xSize: Math.round(Math.random() * 2000),
	ySize: Math.round(Math.random() * 2000),
	zSize: Math.round(Math.random() * 2000),
	wallThickness: Math.round(Math.random() * 20),

	materialId: index,
	materialName: `Материал ${index + 1}`,
	layerThickness: Math.round(Math.random() * 20),
	fillingDensity: Math.round(Math.random() * 20),
	fillType: index,
	speed: Math.round(Math.random() * 60),
	color: '#123123',

	categoryId: 123,
	categoryName: 'Категория' + index,
	deviceId: 123,
	deviceName: 'Устройство' + index,

	file: { name: '123.obj', uid: '123' },

	price: 123,
}));

const Page = () => {
	const [isAddEditFormShown, setIsAddEditFormShown] = useState<boolean>(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState<boolean>(false);
	const [selectedService, setSelectedService] = useState<ServiceRow>();

	const columns: ColumnsType<ServiceRow> = [
		{
			dataIndex: 'id',
			title: 'ID',
			width: 100,
		},
		{
			title: 'Название',
			dataIndex: 'name',
		},
		{
			title: 'Категория',
			dataIndex: 'categoryName',
		},
		{
			title: 'Тип услуги',
			render: (_, record) => (record.type === 'customization' ? 'Кастомизация' : '3D-печать'),
		},
		{
			title: 'Цена',
			render: (_, record) => `${record.price}₽`,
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

	const handleDeleteButtonClick = (device: ServiceRow) => {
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

	const handleEditButtonClick = (service: ServiceRow) => {
		setIsAddEditFormShown(true);
		setSelectedService(service);
	};

	const handleEditModalCancel = () => {
		setIsAddEditFormShown(false);
	};

	const handleEditModalConfirm = (form: ServiceForm) => {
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

			<AddEditServiceModal
				open={isAddEditFormShown}
				onCancel={handleEditModalCancel}
				onConfirm={handleEditModalConfirm}
				selectedService={selectedService}
			/>
		</Flex>
	);
};

export default Page;
