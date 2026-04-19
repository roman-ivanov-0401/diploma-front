'use client';

import { Form, Input, Modal, Image, Flex, Card } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { DeliveryPoint, resolveGatewayAssetUrl } from '@libs/shared';
import { UserForm, UserRow } from '../../model';
import { TruckOutlined } from '@ant-design/icons';
import Text from 'antd/es/typography/Text';
import { useEffect } from 'react';

export interface AddEditUserModalProps {
	open: boolean;
	selectedUser?: UserRow;

	onConfirm: (form: UserForm) => void;
	onCancel: () => void;
}

export const AddEditUserModal = (props: AddEditUserModalProps) => {
	const { onCancel, onConfirm, open, selectedUser } = props;
	const [form] = Form.useForm<UserForm>();

	useEffect(() => {
		if (open && selectedUser) {
			form.setFieldsValue({
				fullname: selectedUser.fullname,
				email: selectedUser.email,
				phone: selectedUser.phone,
				avatar: selectedUser.avatar,
				cover: selectedUser.cover,
				deliveryPoints: selectedUser.deliveryPoints,
			});
		}
	}, [open, selectedUser, form]);

	const points: DeliveryPoint[] = selectedUser?.deliveryPoints ?? [];

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			onOk={() => form.submit()}
			centered
			title="Просмотр данных о пользователе"
			width={900}
			okText="Закрыть"
		>
			<Form<UserForm>
				form={form}
				onFinish={onConfirm}
				labelCol={{ span: 5 }}
			>
				<FormItem
					name="fullname"
					label="ФИО"
				>
					<Input
						placeholder="Имя"
						disabled
					/>
				</FormItem>
				<FormItem
					name="email"
					label="Почта"
				>
					<Input
						placeholder="example@mail.org"
						disabled
					/>
				</FormItem>
				<FormItem
					name="phone"
					label="Тел."
				>
					<Input
						placeholder="+7 (123) 456-78-90"
						disabled
					/>
				</FormItem>
				<FormItem
					name="avatar"
					label="Аватар"
				>
					<Image
						width={64}
						height={64}
						src={selectedUser?.avatar ? resolveGatewayAssetUrl(selectedUser.avatar) : '/avatar.avif'}
						alt="avatar"
					/>
				</FormItem>
				<FormItem
					name="cover"
					label="Обложка"
				>
					<Image
						width={128}
						height={64}
						src={selectedUser?.cover ? resolveGatewayAssetUrl(selectedUser.cover) : '/cabinetCover.jpg'}
						alt="cover"
					/>
				</FormItem>
				<FormItem
					name="deliveryPoints"
					label="Точки доставки"
				>
					<Flex
						gap={8}
						vertical
					>
						{points.length === 0 && <Text type="secondary">Нет данных о точках доставки</Text>}
						{points.map(({ address, date, id }) => (
							<Card
								key={id}
								styles={{ body: { padding: 8 } }}
							>
								<Flex gap={8}>
									<TruckOutlined style={{ fontSize: 32 }} />
									<Flex
										vertical
										gap={4}
										style={{ paddingLeft: 4 }}
									>
										<Text>
											Адрес: <Text type="secondary">{address}</Text>
										</Text>
										<Text>
											Дата изменения:{' '}
											<Text type="secondary">{date.format('DD.MM.YYYY HH:mm:ss')}</Text>
										</Text>
									</Flex>
								</Flex>
							</Card>
						))}
					</Flex>
				</FormItem>
			</Form>
		</Modal>
	);
};
