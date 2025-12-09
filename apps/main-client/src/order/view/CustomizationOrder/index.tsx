import { Button, Card, Form, Select, Upload } from 'antd';
import styles from './index.module.scss';
import { CSSProperties } from 'react';
import FormItem from 'antd/es/form/FormItem';
import { CustomizationForm } from '../../model/types/CustomizationForm.type';
import TextArea from 'antd/es/input/TextArea';
import { DefaultOptionType } from 'antd/es/select';
import { PlusOutlined } from '@ant-design/icons';
import Title from 'antd/es/typography/Title';

export interface CustomizationOrderProps {
	style?: CSSProperties;
}

// category: string;
// device: string;
// attachments: UploadFile[];
// description: string;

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

export const CustomizationOrder = (props: CustomizationOrderProps) => {
	const { style } = props;

	return (
		<Card
			rootClassName={styles['container']}
			style={{ ...style }}
		>
			<Title level={2}>Заказ на кастомизацию устройства #123</Title>
			<Form<CustomizationForm> labelCol={{ span: 6 }}>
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
					name="description"
					label="Дополнительное описание"
				>
					<TextArea placeholder="Описание..." />
				</FormItem>
			</Form>
		</Card>
	);
};
