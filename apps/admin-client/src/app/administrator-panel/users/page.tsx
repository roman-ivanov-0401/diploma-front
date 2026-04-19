'use client';

import { EyeOutlined } from '@ant-design/icons';
import { Button, Flex, Table, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useCallback, useEffect, useState } from 'react';
import { UserRow, UserForm } from '../../../users/model';
import { AddEditUserModal } from '../../../users';
import { listAdminUsers } from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';

const Page = () => {
	const accessToken = useAuthStore((s) => s.accessToken);
	const [rows, setRows] = useState<UserRow[]>([]);
	const [loading, setLoading] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedUser, setSelectedUser] = useState<UserRow>();

	const load = useCallback(async () => {
		if (!accessToken) {
			setRows([]);
			return;
		}
		setLoading(true);
		try {
			const res = await listAdminUsers(accessToken, { take: 500 });
			setRows(
				res.records.map((u) => ({
					id: u.id,
					fullname: u.fullname ?? '—',
					email: u.email,
					avatar: u.avatar ?? '',
					cover: u.cover ?? '',
					phone: u.phone ?? '—',
					deliveryPoints: [],
				})),
			);
		} catch {
			message.error('Не удалось загрузить пользователей');
		} finally {
			setLoading(false);
		}
	}, [accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const columns: ColumnsType<UserRow> = [
		{ dataIndex: 'id', title: 'ID', width: 100 },
		{ dataIndex: 'fullname', title: 'Имя' },
		{ dataIndex: 'email', title: 'Почта' },
		{ dataIndex: 'phone', title: 'Номер телефона' },
		{
			title: 'Действия',
			width: 80,
			render: (_, record) => (
				<Button
					icon={<EyeOutlined />}
					onClick={() => {
						setSelectedUser(record);
						setIsModalOpen(true);
					}}
				/>
			),
		},
	];

	return (
		<Flex
			style={{ width: '100%', padding: '16px' }}
			vertical
			gap={16}
		>
			<Table
				rowKey={(record) => record.id}
				columns={columns}
				dataSource={rows}
				loading={loading}
				style={{ width: '100%' }}
			/>

			<AddEditUserModal
				open={isModalOpen}
				onCancel={() => setIsModalOpen(false)}
				onConfirm={(_form: UserForm) => setIsModalOpen(false)}
				selectedUser={selectedUser}
			/>
		</Flex>
	);
};

export default Page;
