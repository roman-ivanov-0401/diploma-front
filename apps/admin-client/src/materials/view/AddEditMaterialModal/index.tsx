import { Form, Input, Modal } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';
import { MaterialForm, MaterialRow } from '../../model';
import { useEffect } from 'react';

export interface AddEditMaterialModalProps {
	open: boolean;
	selectedMaterial?: MaterialRow;

	onConfirm: (form: MaterialForm) => void;
	onCancel: () => void;
}

export const AddEditMaterialModal = (props: AddEditMaterialModalProps) => {
	const { onCancel, onConfirm, open, selectedMaterial } = props;

	const [form] = Form.useForm<MaterialForm>();

	useEffect(() => {
		if (open) {
			form.setFieldsValue(selectedMaterial ? { name: selectedMaterial.name } : { name: '' });
		}
	}, [open, selectedMaterial, form]);

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			onOk={() => form.submit()}
			centered
			title={selectedMaterial ? 'Редактирование записи' : 'Добавление записи'}
			okText="Сохранить"
		>
			<Form<MaterialForm>
				form={form}
				layout="vertical"
				onFinish={onConfirm}
			>
				<FormItem
					name="name"
					rules={[requiredRule]}
					label="Название"
				>
					<Input placeholder="Наименование материала" />
				</FormItem>
			</Form>
		</Modal>
	);
};
