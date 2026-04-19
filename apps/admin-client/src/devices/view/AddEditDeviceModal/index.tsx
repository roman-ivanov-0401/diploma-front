import { Form, Input, Modal } from 'antd';
import { DeviceForm, DeviceRow } from './../../model';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';
import { useEffect } from 'react';

export interface AddEditDeviceModalProps {
	open: boolean;
	selectedDevice?: DeviceRow;

	onConfirm: (form: DeviceForm) => void;
	onCancel: () => void;
}

export const AddEditDeviceModal = (props: AddEditDeviceModalProps) => {
	const { onCancel, onConfirm, open, selectedDevice } = props;

	const [form] = Form.useForm<DeviceForm>();

	useEffect(() => {
		if (open) {
			form.setFieldsValue(selectedDevice ? { name: selectedDevice.name } : { name: '' });
		}
	}, [open, selectedDevice, form]);

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			onOk={() => form.submit()}
			centered
			title={selectedDevice ? 'Редактирование записи' : 'Добавление записи'}
			okText="Сохранить"
		>
			<Form<DeviceForm>
				form={form}
				layout="vertical"
				onFinish={onConfirm}
			>
				<FormItem
					name="name"
					rules={[requiredRule]}
					label="Название"
				>
					<Input placeholder="Наименование устройства" />
				</FormItem>
			</Form>
		</Modal>
	);
};
