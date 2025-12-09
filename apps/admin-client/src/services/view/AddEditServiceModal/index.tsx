import { Button, ColorPicker, Form, InputNumber, Modal, Select, Upload } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import Title from 'antd/es/typography/Title';
import TextArea from 'antd/es/input/TextArea';
import { DefaultOptionType } from 'antd/es/select';
import { ServiceForm, ServiceRow } from '../../model';
import { PlusOutlined } from '@ant-design/icons';

export interface AddEditServiceModalProps {
	open: boolean;
	selectedService?: ServiceRow;

	onConfirm: (form: ServiceForm) => void;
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

export const AddEditServiceModal = (props: AddEditServiceModalProps) => {
	const { onCancel, onConfirm, open, selectedService } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title={selectedService ? 'Редактирование записи' : 'Добавление записи'}
			width={900}
		>
			<Title level={2}>
				{selectedService?.type === 'customization'
					? 'Услуга кастомизации устройства #' + selectedService.id
					: 'Услуга 3D-печати #' + selectedService?.id}
			</Title>
			{selectedService?.type === 'print' && (
				<Form
					onFinish={onConfirm}
					labelCol={{ span: 6 }}
				>
					<FormItem
						label="Длина"
						name="xSize"
					>
						<InputNumber style={{ width: '100%' }} />
					</FormItem>
					<FormItem
						label="Ширина"
						name="ySize"
					>
						<InputNumber style={{ width: '100%' }} />
					</FormItem>
					<FormItem
						label="Высота"
						name="zSize"
					>
						<InputNumber style={{ width: '100%' }} />
					</FormItem>
					<FormItem
						label="Толщина стенок"
						name="wallThickness"
					>
						<InputNumber style={{ width: '100%' }} />
					</FormItem>
					<FormItem
						label="Материал"
						name="materialId"
					>
						<Select />
					</FormItem>
					<FormItem
						name="layerThickness"
						label="Толщина слоя"
					>
						<InputNumber style={{ width: '100%' }} />
					</FormItem>
					<FormItem
						name="fillingDensity"
						label="Плотность заполнения"
					>
						<InputNumber style={{ width: '100%' }} />
					</FormItem>
					<FormItem
						name="fillType"
						label="Тип заливки"
					>
						<Select />
					</FormItem>
					<FormItem
						name="speed"
						label="Скорость"
					>
						<InputNumber style={{ width: '100%' }} />
					</FormItem>
					<FormItem
						name="color"
						label="Цвет"
					>
						<ColorPicker showText={(color) => <span>({color.toHexString()})</span>} />
					</FormItem>

					<FormItem
						name="description"
						label="Дополнительное описание"
					>
						<TextArea placeholder="Описание..." />
					</FormItem>
					<FormItem
						name="price"
						label="Цена"
					>
						<InputNumber
							prefix="₽"
							precision={2}
							decimalSeparator=","
							placeholder="00,00"
							style={{ width: '100%' }}
						/>
					</FormItem>
				</Form>
			)}
			{selectedService?.type === 'customization' && (
				<Form labelCol={{ span: 6 }}>
					<FormItem
						name="category"
						label="Категория"
					>
						<Select options={categories} />
					</FormItem>
					<FormItem
						name="device"
						label="Устройство"
					>
						<Select options={options} />
					</FormItem>
					<FormItem
						name="description"
						label="Дополнительное описание"
					>
						<TextArea placeholder="Описание..." />
					</FormItem>
					<FormItem
						name="attachments"
						label="Приложения"
					>
						<Upload multiple>
							<Button>
								<PlusOutlined /> Прикрепить файлы
							</Button>
						</Upload>
					</FormItem>
					<FormItem
						name="price"
						label="Цена"
					>
						<InputNumber
							prefix="₽"
							precision={2}
							decimalSeparator=","
							placeholder="00,00"
							style={{ width: '100%' }}
						/>
					</FormItem>
				</Form>
			)}
		</Modal>
	);
};
