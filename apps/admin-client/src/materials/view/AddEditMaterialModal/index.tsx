import { Form, Input, Modal } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { requiredRule } from '@libs/shared';
import { MaterialForm, MaterialRow } from '../../model';

export interface AddEditMaterialModalProps {
	open: boolean;
	selectedMaterial?: MaterialRow;

	onConfirm: (form: MaterialForm) => void;
	onCancel: () => void;
}

export const AddEditMaterialModal = (props: AddEditMaterialModalProps) => {
	const { onCancel, onConfirm, open, selectedMaterial } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			centered
			title={selectedMaterial ? 'Редактирование записи' : 'Добавление записи'}
		>
			<Form onFinish={onConfirm}>
				<FormItem rules={[requiredRule]}>
					<Input placeholder="Наименование устройства" />
				</FormItem>
			</Form>
		</Modal>
	);
};
