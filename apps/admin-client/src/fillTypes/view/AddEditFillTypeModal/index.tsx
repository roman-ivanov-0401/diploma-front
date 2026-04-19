import { Form, Input, Modal } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';
import { FillTypeForm, FillTypeRow } from '../../model';
import { useEffect } from 'react';

export interface AddEditFillTypeModalProps {
	open: boolean;
	selectedFillType?: FillTypeRow;

	onConfirm: (form: FillTypeForm) => void;
	onCancel: () => void;
}

export const AddEditFillTypeModal = (props: AddEditFillTypeModalProps) => {
	const { onCancel, onConfirm, open, selectedFillType } = props;

	const [form] = Form.useForm<FillTypeForm>();

	useEffect(() => {
		if (open) {
			form.setFieldsValue(selectedFillType ? { name: selectedFillType.name } : { name: '' });
		}
	}, [open, selectedFillType, form]);

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			onOk={() => form.submit()}
			centered
			title={selectedFillType ? 'Редактирование записи' : 'Добавление записи'}
			okText="Сохранить"
		>
			<Form<FillTypeForm>
				form={form}
				layout="vertical"
				onFinish={onConfirm}
			>
				<FormItem
					name="name"
					rules={[requiredRule]}
					label="Название"
				>
					<Input placeholder="Наименование типа заполнения" />
				</FormItem>
			</Form>
		</Modal>
	);
};
