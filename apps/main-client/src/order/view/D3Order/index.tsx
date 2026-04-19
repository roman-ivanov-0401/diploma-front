'use client';

import { Button, Card, ColorPicker, Form, FormInstance, InputNumber, Select, Upload } from 'antd';
import styles from './index.module.scss';
import { CSSProperties } from 'react';
import Title from 'antd/es/typography/Title';
import FormItem from 'antd/es/form/FormItem';
import { D3OrderForm } from '../../model/types/D3OrderForm.type';
import TextArea from 'antd/es/input/TextArea';
import { PlusOutlined } from '@ant-design/icons';
import type { DefaultOptionType } from 'antd/es/select';

export interface D3OrderProps {
	style?: CSSProperties;
	form?: FormInstance<D3OrderForm>;
	materialOptions?: DefaultOptionType[];
	fillTypeOptions?: DefaultOptionType[];
	/** Заголовок карточки (несколько форм на странице заказа). */
	cardTitle?: string;
}

export const D3Order = (props: D3OrderProps) => {
	const { style, form: formProp, materialOptions = [], fillTypeOptions = [], cardTitle } = props;

	const [innerForm] = Form.useForm<D3OrderForm>();
	const form = formProp ?? innerForm;

	return (
		<Card
			style={{ ...style }}
			rootClassName={styles['container']}
		>
			<Title level={2}>{cardTitle ?? 'Заказ на 3D-печать'}</Title>
			<Form<D3OrderForm>
				form={form}
				labelCol={{ span: 5 }}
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
					<Select
						allowClear
						options={materialOptions}
					/>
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
					<Select
						allowClear
						options={fillTypeOptions}
					/>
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
					getValueFromEvent={(c) =>
						c && typeof c === 'object' && 'toHexString' in c && typeof c.toHexString === 'function'
							? (c as { toHexString: () => string }).toHexString()
							: c
					}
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
