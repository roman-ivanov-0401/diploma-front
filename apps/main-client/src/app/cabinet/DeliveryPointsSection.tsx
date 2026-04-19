'use client';

import { Button, Card, Checkbox, Flex, Form, Input, Modal, Popconfirm, Radio, Space, Typography, message } from 'antd';
import { useState } from 'react';
import type { MeDeliveryPoint } from '@libs/shared';
import {
	createMeDeliveryPoint,
	deleteMeDeliveryPoint,
	listMeDeliveryPoints,
	patchMeDeliveryPoint,
} from '@libs/shared';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';

export interface DeliveryPointsSectionProps {
	accessToken: string;
	points: MeDeliveryPoint[];
	onPointsChange: (next: MeDeliveryPoint[]) => void;
	compact?: boolean;
}

async function ensureExclusiveSelection(accessToken: string, selectedId: number) {
	const list = await listMeDeliveryPoints(accessToken);
	await Promise.all(
		list.map((p) =>
			patchMeDeliveryPoint(accessToken, p.id, {
				isSelected: p.id === selectedId,
			}),
		),
	);
}

export const DeliveryPointsSection = (props: DeliveryPointsSectionProps) => {
	const { accessToken, points, onPointsChange, compact } = props;
	const [modalOpen, setModalOpen] = useState(false);
	const [editing, setEditing] = useState<MeDeliveryPoint | null>(null);
	const [form] = Form.useForm<{ address: string; isSelected: boolean }>();

	const pushList = async () => {
		const list = await listMeDeliveryPoints(accessToken);
		onPointsChange(list);
	};

	const openAdd = () => {
		setEditing(null);
		form.setFieldsValue({
			address: '',
			isSelected: points.length === 0,
		});
		setModalOpen(true);
	};

	const openEdit = (p: MeDeliveryPoint) => {
		setEditing(p);
		form.setFieldsValue({
			address: p.address,
			isSelected: p.isSelected,
		});
		setModalOpen(true);
	};

	const saveModal = async () => {
		const v = await form.validateFields();
		const addr = v.address.trim();
		if (!addr) {
			message.error('Укажите адрес');
			return;
		}
		try {
			let targetId: number;
			if (editing) {
				await patchMeDeliveryPoint(accessToken, editing.id, {
					address: addr,
					isSelected: v.isSelected,
				});
				targetId = editing.id;
			} else {
				const created = await createMeDeliveryPoint(accessToken, {
					address: addr,
					isSelected: v.isSelected,
				});
				targetId = created.id;
			}
			setModalOpen(false);
			await pushList();
			if (v.isSelected) {
				await ensureExclusiveSelection(accessToken, targetId);
				await pushList();
			}
			message.success(editing ? 'Точка обновлена' : 'Точка добавлена');
		} catch (e) {
			message.error(e instanceof Error ? e.message : 'Ошибка сохранения');
		}
	};

	const remove = async (id: number) => {
		try {
			await deleteMeDeliveryPoint(accessToken, id);
			message.success('Удалено');
			await pushList();
		} catch (e) {
			message.error(e instanceof Error ? e.message : 'Ошибка удаления');
		}
	};

	const setPrimary = async (id: number) => {
		try {
			await ensureExclusiveSelection(accessToken, id);
			await pushList();
		} catch (e) {
			message.error(e instanceof Error ? e.message : 'Не удалось выбрать точку');
		}
	};

	const selectedId = points.find((p) => p.isSelected)?.id;

	return (
		<div>
			<Flex
				justify="space-between"
				align="center"
				wrap="wrap"
				gap={8}
			>
				<Typography.Title
					level={5}
					style={{ margin: 0 }}
				>
					Точки доставки
				</Typography.Title>
				<Button
					type="primary"
					size="small"
					icon={<PlusOutlined />}
					onClick={openAdd}
				>
					Добавить
				</Button>
			</Flex>
			<Radio.Group
				style={{ width: '100%', marginTop: 8 }}
				value={selectedId}
				onChange={(e) => void setPrimary(Number(e.target.value))}
			>
				<Flex
					vertical
					gap={8}
					style={{ marginTop: 8 }}
				>
					{points.map((p) => (
						<Card
							key={p.id}
							size="small"
							styles={{ body: { padding: compact ? 8 : 12 } }}
						>
							<Flex
								justify="space-between"
								align="flex-start"
								gap={8}
								wrap="wrap"
							>
								<Flex
									gap={8}
									style={{ minWidth: 0, flex: 1 }}
								>
									<Radio value={p.id} />
									<Typography.Text style={{ wordBreak: 'break-word' }}>{p.address}</Typography.Text>
								</Flex>
								<Space>
									<Button
										type="text"
										size="small"
										icon={<EditOutlined />}
										onClick={() => openEdit(p)}
										aria-label="Редактировать"
									/>
									<Popconfirm
										title="Удалить точку доставки?"
										okText="Да"
										cancelText="Нет"
										onConfirm={() => void remove(p.id)}
									>
										<Button
											type="text"
											size="small"
											danger
											icon={<DeleteOutlined />}
											aria-label="Удалить"
										/>
									</Popconfirm>
								</Space>
							</Flex>
						</Card>
					))}
				</Flex>
			</Radio.Group>
			<Modal
				title={editing ? 'Редактировать точку' : 'Новая точка доставки'}
				open={modalOpen}
				onCancel={() => setModalOpen(false)}
				onOk={() => void saveModal()}
				okText="Сохранить"
				destroyOnClose
			>
				<Form
					form={form}
					layout="vertical"
				>
					<Form.Item
						name="address"
						label="Адрес"
						rules={[{ required: true, message: 'Укажите адрес' }]}
					>
						<Input.TextArea rows={3} />
					</Form.Item>
					<Form.Item
						name="isSelected"
						label="Основная точка"
						valuePropName="checked"
					>
						<Checkbox>Сделать выбранной по умолчанию</Checkbox>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};
