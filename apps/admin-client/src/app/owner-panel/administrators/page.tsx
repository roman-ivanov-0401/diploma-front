'use client';

import { CloseOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Flex, Select, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { ConfirmDeleteModal } from '../../../flow';
import { UserRow } from '../../../users/model';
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
	const [isDeleteModalShown, setIsDeleteModalShown] = useState<boolean>(false);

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
			title: 'Действия',
			width: 40,
			render: (_, record) => (
				<Flex
					gap={8}
					justify="center"
				>
					<Button
						icon={<CloseOutlined />}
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

	return (
		<Flex
			style={{ width: '100%', padding: '16px' }}
			vertical
			gap={16}
		>
			<Flex
				gap={8}
				justify="end"
			>
				<Select
					options={dataSource.map((user) => ({ value: user.id, label: user.fullname }))}
					placeholder="Выберите сотрудника"
					style={{ width: 250 }}
				/>
				<Button type="primary">
					<PlusOutlined />
					Назначить администратором
				</Button>
			</Flex>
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
		</Flex>
	);
};

export default Page;
