'use client';

import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { UserRow, UserForm } from '../../../users/model';
import { AddEditUserModal } from '../../../users';
import dayjs from 'dayjs';

const dataSource: UserRow[] = Array.from({ length: 40 }, (_, i) => i).map((index) => ({
	id: index,
	fullname: `Иванов Иван Иванович ${index}`,
	avatar: '/avatar.avif',
	cover: '/cabinetCover.jpg',
	deliveryPoints: [{ address: `ул. Пушкина, д. ${index + 1}`, creation_date: dayjs(), id: index }],
	email: `example${index + 1}@mail.org`,
	phone: `+7 (910) 864-72-22`,
}));

const Page = () => {
	const [isAddEditFormShown, setIsAddEditFormShown] = useState<boolean>(false);
	const [isDeleteModalShown, setIsDeleteModalShown] = useState<boolean>(false);
	const [selectedUser, setSelectedUser] = useState<UserRow>();

	const columns: ColumnsType<UserRow> = [
		{
			dataIndex: 'id',
			title: 'ID',
			width: 100,
		},
		{
			dataIndex: 'fullname',
			title: 'Имя',
		},
		{
			dataIndex: 'email',
			title: 'Почта',
		},
		{
			dataIndex: 'phone',
			title: 'Номер телефона',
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

	const handleDeleteButtonClick = (user: UserRow) => {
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

	const handleEditButtonClick = (user: UserRow) => {
		setIsAddEditFormShown(true);
		setSelectedUser(user);
	};

	const handleEditModalCancel = () => {
		setIsAddEditFormShown(false);
	};

	const handleEditModalConfirm = (form: UserForm) => {
		setIsAddEditFormShown(false);
	};

	return (
		<Flex
			style={{ width: '100%', padding: '16px' }}
			vertical
			gap={16}
		>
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

			<AddEditUserModal
				open={isAddEditFormShown}
				onCancel={handleEditModalCancel}
				onConfirm={handleEditModalConfirm}
				selectedUser={selectedUser}
			/>
		</Flex>
	);
};

export default Page;
