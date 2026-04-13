import { Button, ColorPicker, Form, InputNumber, Modal, Select, Upload } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { OrderForm, OrderRow } from '../../model';
import Title from 'antd/es/typography/Title';
import TextArea from 'antd/es/input/TextArea';
import { PlusOutlined } from '@ant-design/icons';
import { DefaultOptionType } from 'antd/es/select';

export interface AddEditOrderModalProps {
	open: boolean;
	selectedOrder?: OrderRow;

	onConfirm: (form: OrderForm) => void;
	onCancel: () => void;
}

const categories: DefaultOptionType[] = [
	{
		label: 'Гравировка',
		value: 'Гравировка',
	},
	{
		label: 'Покраска',
		value: 'Покраска',
	},
];

const options: DefaultOptionType[] = [
	{
		label: 'Airpods',
		value: 'Airpods',
	},
	{
		label: 'Ноутбук',
		value: 'Ноутбук',
	},
	{
		label: 'Наушники Sony',
		value: 'Наушники Sony',
	},
];

// const statuses: DefaultOptionType[] = [
// 	{
// 		label: 'В обработке',
// 		value: '1',
// 	},
// 	{
// 		label: 'На уточнении',
// 		value: '2',
// 	},
// 	{
// 		label: 'В процессе',
// 		value: '3',
// 	},
// 	{
// 		label: 'Ожидает',
// 		value: '4',
// 	},
// 	{
// 		label: 'Завершен',
// 		value: '5',
// 	},
// ];

export const AddEditOrderModal = (props: AddEditOrderModalProps) => {
	const { onCancel, onConfirm, open, selectedOrder } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title={selectedOrder ? 'Редактирование записи' : 'Добавление записи'}
			width={900}
		>
			<Title level={2}>
				{selectedOrder?.type === 'customization'
					? 'Заказ на кастомизацию устройства #' + selectedOrder.id
					: 'Заказ на 3D-печать #' + selectedOrder?.id}
			</Title>
			{selectedOrder?.type === 'print' && (
				<Form
					onFinish={onConfirm}
					labelCol={{ span: 6 }}
				>
					<FormItem
						label="Длина"
						name="xSize"
					>
						<InputNumber
							style={{ width: '100%' }}
							disabled
						/>
					</FormItem>
					<FormItem
						label="Ширина"
						name="ySize"
					>
						<InputNumber
							style={{ width: '100%' }}
							disabled
						/>
					</FormItem>
					<FormItem
						label="Высота"
						name="zSize"
					>
						<InputNumber
							style={{ width: '100%' }}
							disabled
						/>
					</FormItem>
					<FormItem
						label="Толщина стенок"
						name="wallThickness"
					>
						<InputNumber
							style={{ width: '100%' }}
							disabled
						/>
					</FormItem>
					<FormItem
						label="Материал"
						name="materialId"
					>
						<Select disabled />
					</FormItem>
					<FormItem
						name="layerThickness"
						label="Толщина слоя"
					>
						<InputNumber
							style={{ width: '100%' }}
							disabled
						/>
					</FormItem>
					<FormItem
						name="fillingDensity"
						label="Плотность заполнения"
					>
						<InputNumber
							style={{ width: '100%' }}
							disabled
						/>
					</FormItem>
					<FormItem
						name="fillType"
						label="Тип заливки"
					>
						<Select disabled />
					</FormItem>
					<FormItem
						name="speed"
						label="Скорость"
					>
						<InputNumber
							style={{ width: '100%' }}
							disabled
						/>
					</FormItem>
					<FormItem
						name="color"
						label="Цвет"
					>
						<ColorPicker
							showText={(color) => <span>({color.toHexString()})</span>}
							disabled
						/>
					</FormItem>
					<FormItem
						name="description"
						label="Дополнительное описание"
					>
						<TextArea
							placeholder="Описание..."
							disabled
						/>
					</FormItem>
				</Form>
			)}
			{selectedOrder?.type === 'customization' && (
				<Form labelCol={{ span: 6 }}>
					<FormItem
						name="category"
						label="Категория"
					>
						<Select
							options={categories}
							disabled
						/>
					</FormItem>
					<FormItem
						name="device"
						label="Устройство"
					>
						<Select
							options={options}
							disabled
						/>
					</FormItem>
					<FormItem
						name="attachments"
						label="Приложения"
					>
						<Upload
							multiple
							disabled
						>
							<Button disabled>
								<PlusOutlined /> Прикрепить файлы
							</Button>
						</Upload>
					</FormItem>
					<FormItem
						name="description"
						label="Дополнительное описание"
					>
						<TextArea
							placeholder="Описание..."
							disabled
						/>
					</FormItem>
				</Form>
			)}
		</Modal>
	);
};
