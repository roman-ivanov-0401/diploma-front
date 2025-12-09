'use client';

import { DeleteOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import dayjs from 'dayjs';
import { ConfirmDeleteModal } from '../../../flow';
import { OrderForm, OrderRow } from '../../../orders/model';
import { AddEditOrderModal } from '../../../orders/view/AddEditOrderModal';

const dataSource: OrderRow[] = Array.from({ length: 40 }, (_, i) => i).map((index) => ({
	id: index,

	type: index % 2 ? 'customization' : 'print',

	xSize: Math.round(Math.random() * 2000),
	ySize: Math.round(Math.random() * 2000),
	zSize: Math.round(Math.random() * 2000),
	wallThickness: Math.round(Math.random() * 20),

	materialId: index,
	materialName: `Маетриал ${index + 1}`,
	layerThickness: Math.round(Math.random() * 20),
	fillingDensity: Math.round(Math.random() * 20),
	fillType: index,
	speed: Math.round(Math.random() * 60),
	color: '#123123',

	categoryId: 123,
	categoryName: 'Категория' + index,
	deviceId: 123,
	deviceName: 'Устройство' + index,
	attachments: [],
	description:
		'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magnam facere dicta quo perspiciatis explicabo rem',

	file: { name: '123.obj', uid: '123' },

	email: 'example@mail.org',
	phone: '+7 (912) 345-67-89',
	status: 'В процессе',
	userName: 'Иванов Иван Иванович',

	completionDate: dayjs(),
	creationDate: dayjs(),
}));

const Page = () => {
	const [isAddEditFormShown, setIsAddEditFormShown] = useState<boolean>(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState<boolean>(false);
	const [selectedOrder, setSelectedOrder] = useState<OrderRow>();

	const columns: ColumnsType<OrderRow> = [
		{
			dataIndex: 'id',
			title: 'ID',
			width: 100,
		},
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
			render: (_, render) => `${render.userName} (${render.email} / ${render.phone})`,
		},
		{
			title: 'Статус',
			dataIndex: 'status',
		},
		{
			title: 'Действия',
			width: 80,
			render: (_, record) => (
				<Flex gap={8}>
					<Button
						icon={<EyeOutlined />}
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

	const handleDeleteButtonClick = (device: OrderRow) => {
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

	const handleEditButtonClick = (order: OrderRow) => {
		setIsAddEditFormShown(true);
		setSelectedOrder(order);
	};

	const handleEditModalCancel = () => {
		setIsAddEditFormShown(false);
	};

	const handleEditModalConfirm = (form: OrderForm) => {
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

			<AddEditOrderModal
				open={isAddEditFormShown}
				onCancel={handleEditModalCancel}
				onConfirm={handleEditModalConfirm}
				selectedOrder={selectedOrder}
			/>
		</Flex>
	);
};

export default Page;
