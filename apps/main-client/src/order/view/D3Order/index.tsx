'use client';

import { Button, Card, ColorPicker, Form, InputNumber, Select, Upload } from 'antd';
import styles from './index.module.scss';
import { CSSProperties } from 'react';
import Title from 'antd/es/typography/Title';
import FormItem from 'antd/es/form/FormItem';
import { D3OrderForm } from '../../model/types/D3OrderForm.type';
import TextArea from 'antd/es/input/TextArea';
import { PlusOutlined } from '@ant-design/icons';

export interface D3OrderProps {
	style?: CSSProperties;
}

export const D3Order = (props: D3OrderProps) => {
	const { style } = props;

	return (
		<Card
			style={{ ...style }}
			rootClassName={styles['container']}
		>
			<Title level={2}>Заказ на 3D-печать #123</Title>
			<Form<D3OrderForm> labelCol={{ span: 5 }}>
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
					// name="attachments"
					label="Приложения"
					// valuePropName="fileList"
				>
					<Upload>
						<Button>
							<PlusOutlined /> Прикрепить файл модели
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
