'use client';

import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { DeviceForm, DeviceRow } from '../../../devices/model';
import { AddEditDeviceModal } from '../../../devices';

const realDevices = [
	'Apple iPhone 15 Pro',
	'Apple MacBook Air 13',
	'Apple MacBook Pro 14',
	'ASUS ROG Strix Scar 17',
	'Lenovo Legion 5 / Legion Pro 5',
	'Sony WH‑1000XM5',
	'Apple AirPods Pro',
	'Samsung Galaxy Buds2 Pro',
	'Aurian Storm 2',
	'Noble Audio Khan',
];

function generateRandomString(length: number) {
	const characters = '0123456789';
	let result = '';
	for (let i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * characters.length));
	}
	return Number(result);
}

const dataSource: DeviceRow[] = Array.from({ length: 40 }, (_, i) => i).map((index) => ({
	id: generateRandomString(10),
	name: realDevices[index % realDevices.length],
}));

const Page = () => {
	const [isAddEditFormShown, setIsAddEditFormShown] = useState<boolean>(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState<boolean>(false);
	const [selectedDevice, setSelectedDevice] = useState<DeviceRow>();

	const columns: ColumnsType<DeviceRow> = [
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

	const handleEditButtonClick = (device: DeviceRow) => {
		setIsAddEditFormShown(true);
		setSelectedDevice(device);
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

			<AddEditDeviceModal
				open={isAddEditFormShown}
				onCancel={handleEditModalCancel}
				onConfirm={handleEditModalConfirm}
				selectedDevice={selectedDevice}
			/>
		</Flex>
	);
};

export default Page;
