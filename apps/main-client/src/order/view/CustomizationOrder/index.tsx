'use client';

import { Card, Form, FormInstance, Select } from 'antd';
import styles from './index.module.scss';
import { CSSProperties } from 'react';
import type { CustomizationOrderFormValues } from '../../model/types/CustomizationOrderForm.type';
import TextArea from 'antd/es/input/TextArea';
import Title from 'antd/es/typography/Title';
import type { DefaultOptionType } from 'antd/es/select';

export interface CustomizationOrderProps {
	style?: CSSProperties;
	form: FormInstance<CustomizationOrderFormValues>;
	categoryOptions: DefaultOptionType[];
	deviceOptions: DefaultOptionType[];
	/** Заголовок карточки при нескольких формах на странице. */
	cardTitle?: string;
}

export const CustomizationOrder = (props: CustomizationOrderProps) => {
	const { style, form, categoryOptions, deviceOptions, cardTitle } = props;

	return (
		<Card
			rootClassName={styles['container']}
			style={{ ...style }}
		>
			<Title level={2}>{cardTitle ?? 'Кастомизация устройства'}</Title>
			<Form<CustomizationOrderFormValues>
				form={form}
				layout="vertical"
			>
				<Form.Item
					name="categoryId"
					label="Категория"
					rules={[{ required: true, message: 'Выберите категорию' }]}
				>
					<Select
						allowClear
						showSearch
						optionFilterProp="label"
						placeholder="Категория"
						options={categoryOptions}
					/>
				</Form.Item>
				<Form.Item
					name="deviceId"
					label="Устройство"
					rules={[{ required: true, message: 'Выберите устройство' }]}
				>
					<Select
						allowClear
						showSearch
						optionFilterProp="label"
						placeholder="Устройство"
						options={deviceOptions}
					/>
				</Form.Item>
				<Form.Item
					name="description"
					label="Дополнительное описание"
				>
					<TextArea
						rows={4}
						placeholder="Опишите желаемую кастомизацию"
					/>
				</Form.Item>
			</Form>
		</Card>
	);
};
