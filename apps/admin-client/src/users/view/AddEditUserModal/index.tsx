import { Form, Input, Modal, Image, Flex, Card } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { DeliveryPoint, requiredRule } from '@libs/shared';
import { UserForm, UserRow } from '../../model';
import dayjs from 'dayjs';
import { TruckOutlined } from '@ant-design/icons';
import Text from 'antd/es/typography/Text';

export interface AddEditUserModalProps {
	open: boolean;
	selectedUser?: UserRow;

	onConfirm: (form: UserForm) => void;
	onCancel: () => void;
}

const deliveryPoints: DeliveryPoint[] = Array.from({ length: 4 }, (_, i) => i).map((index) => ({
	id: index,
	address: `г. Москва, ул. Пушкина, д. ${index + 1}`,
	date: dayjs(),
}));

export const AddEditUserModal = (props: AddEditUserModalProps) => {
	const { onCancel, onConfirm, open, selectedUser } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title="Просмотр данных о пользователе"
			width={900}
		>
			<Form
				onFinish={onConfirm}
				labelCol={{ span: 5 }}
			>
				<FormItem
					rules={[requiredRule]}
					name="fullname"
					label="ФИО"
				>
					<Input
						placeholder="Имя"
						disabled
					/>
				</FormItem>
				<FormItem
					rules={[requiredRule]}
					name="email"
					label="Почта"
				>
					<Input
						placeholder="example@mail.org"
						disabled
					/>
				</FormItem>
				<FormItem
					rules={[requiredRule]}
					name="phone"
					label="Тел."
				>
					<Input
						placeholder="+7 (123) 456-78-90"
						disabled
					/>
				</FormItem>
				<FormItem
					rules={[requiredRule]}
					name="avatar"
					label="Аватар"
				>
					<Image
						width={64}
						height={64}
						src="/avatar.avif"
						alt="avatar"
					/>
				</FormItem>
				<FormItem
					rules={[requiredRule]}
					name="cover"
					label="Обложка"
				>
					<Image
						width={128}
						height={64}
						src="/cabinetCover.jpg"
						alt="avatar"
					/>
				</FormItem>
				<FormItem
					rules={[requiredRule]}
					name="deliveryPoints"
					label="Точки доставки"
				>
					<Flex
						gap={8}
						vertical
					>
						{deliveryPoints.map(({ address, date, id }) => (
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
