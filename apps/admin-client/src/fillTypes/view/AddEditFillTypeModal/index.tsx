import { Form, Input, Modal } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';
import { FillTypeForm, FillTypeRow } from '../../model';

export interface AddEditFillTypeModalProps {
	open: boolean;
	selectedDevice?: FillTypeRow;

	onConfirm: (form: FillTypeForm) => void;
	onCancel: () => void;
}

export const AddEditFillTypeModal = (props: AddEditFillTypeModalProps) => {
	const { onCancel, onConfirm, open, selectedDevice } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title={selectedDevice ? 'Редактирование записи' : 'Добавление записи'}
		>
			<Form onFinish={onConfirm}>
				<FormItem
					rules={[requiredRule]}
					label="Название"
				>
					<Input placeholder="Наименование типа заполнения" />
				</FormItem>
			</Form>
		</Modal>
	);
};
