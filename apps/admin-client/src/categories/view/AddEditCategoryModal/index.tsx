import { Button, Form, Input, Modal, Select } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';
import { CategoryForm, CategoryRow } from '../../model';
import { DefaultOptionType } from 'antd/es/select';
import { useEffect } from 'react';

export interface AddEditCategoryModalProps {
	open: boolean;
	selectedCategory?: CategoryRow;
	parentOptions: DefaultOptionType[];

	onConfirm: (form: CategoryForm) => void;
	onCancel: () => void;
}

export const AddEditCategoryModal = (props: AddEditCategoryModalProps) => {
	const { onCancel, onConfirm, open, selectedCategory, parentOptions } = props;

	const [form] = Form.useForm<CategoryForm>();

	useEffect(() => {
		if (open) {
			form.setFieldsValue(
				selectedCategory
					? {
							name: selectedCategory.name,
							parent_category_id: selectedCategory.parent_category_id,
						}
					: { name: '', parent_category_id: null },
			);
		}
	}, [open, selectedCategory, form]);

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			onOk={() => form.submit()}
			centered
			title={selectedCategory ? 'Редактирование записи' : 'Добавление записи'}
			okText="Сохранить"
		>
			<Form<CategoryForm>
				form={form}
				layout="vertical"
				onFinish={onConfirm}
			>
				<FormItem
					name="name"
					label="Название"
					rules={[requiredRule]}
				>
					<Input placeholder="Наименование категории" />
				</FormItem>
				<FormItem
					name="parent_category_id"
					label="Родительская категория"
				>
					<Select
						allowClear
						placeholder="Нет (корень)"
						options={parentOptions}
					/>
				</FormItem>
				<Button
					htmlType="submit"
					style={{ display: 'none' }}
				/>
			</Form>
		</Modal>
	);
};
