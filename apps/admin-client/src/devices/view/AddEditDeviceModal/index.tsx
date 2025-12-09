import { Form, Input, Modal } from 'antd';
import { DeviceForm, DeviceRow } from './../../model';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';

export interface AddEditDeviceModalProps {
	open: boolean;
	selectedDevice?: DeviceRow;

	onConfirm: (form: DeviceForm) => void;
	onCancel: () => void;
}

export const AddEditDeviceModal = (props: AddEditDeviceModalProps) => {
	const { onCancel, onConfirm, open, selectedDevice } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title={selectedDevice ? 'Редактирование записи' : 'Добавление записи'}
		>
			<Form onFinish={onConfirm}>
				<FormItem rules={[requiredRule]}>
					<Input placeholder="Наименование устройства" />
				</FormItem>
			</Form>
		</Modal>
	);
};
