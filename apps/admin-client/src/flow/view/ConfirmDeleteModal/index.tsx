import { Modal } from 'antd';
import Text from 'antd/es/typography/Text';

export interface ConfirmDeleteModalProps {
	open: boolean;

	onConfirm: () => void;
	onCancel: () => void;
}

export const ConfirmDeleteModal = (props: ConfirmDeleteModalProps) => {
	const { onCancel, onConfirm, open } = props;

	return (
		<Modal
			open={open}
			onCancel={onCancel}
			onOk={onConfirm}
			title="Подтвердите удаление"
			centered
			okButtonProps={{ danger: true }}
		>
			<Text>Вы действительно хотите удалить выбранную запись?</Text>
		</Modal>
	);
};
