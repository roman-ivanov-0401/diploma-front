import { Form, Input, Modal, Select } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';
import { DefaultOptionType } from 'antd/es/select';
import { CategoryForm, CategoryRow } from '../../model';

export interface AddEditDeviceModalProps {
	open: boolean;
	selectedCategory?: CategoryRow;

	onConfirm: (form: CategoryForm) => void;
	onCancel: () => void;
}

const mockOptions: DefaultOptionType[] = [
	{
		value: 1,
		label: '3D-Печать',
	},
	{
		value: 2,
		label: 'Категория 2',
	},
];

export const AddEditCategoryModal = (props: AddEditDeviceModalProps) => {
	const { onCancel, onConfirm, open, selectedCategory } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title={selectedCategory ? 'Редактирование записи' : 'Добавление записи'}
		>
			<Form onFinish={onConfirm}>
				<FormItem rules={[requiredRule]}>
					<Input placeholder="Наименование категории" />
				</FormItem>
				<FormItem>
					<Select options={mockOptions} />
				</FormItem>
			</Form>
		</Modal>
	);
};
