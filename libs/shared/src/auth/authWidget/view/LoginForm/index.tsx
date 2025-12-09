'use client';

import { Button, Flex, Form, Input } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { ReactNode } from 'react';
import { emailRule, requiredRule } from '../../../../form';
import { LoginForm } from '../../model/types/LoginForm.model';
import { useForm } from 'antd/es/form/Form';

export interface AuthWidgetLoginFormProps {
	onNoAccountClick: () => void;
	onFormSubmit: (fields: LoginForm) => void;
}

const EMAIL_LABEL = 'Почта';
const PASSWORD_LABEL = 'Пароль';

export const AuthWidgetLoginForm = (props: AuthWidgetLoginFormProps): ReactNode => {
	const { onNoAccountClick, onFormSubmit } = props;

	const [form] = useForm<LoginForm>();

	const handleSubmitButtonClick = () => {
		form.submit();
	};

	return (
		<Flex vertical>
			<Form
				layout="vertical"
				form={form}
				onFinish={onFormSubmit}
			>
				<FormItem
					name="email"
					rules={[requiredRule, emailRule]}
					label={EMAIL_LABEL}
				>
					<Input placeholder="example@mail.com" />
				</FormItem>
				<FormItem
					name="password"
					rules={[requiredRule]}
					label={PASSWORD_LABEL}
				>
					<Input.Password placeholder="********" />
				</FormItem>
			</Form>

			<Flex justify="end">
				<Button
					type="link"
					onClick={onNoAccountClick}
				>
					Нет аккаунта? Зарегистрируйтесь здесь
				</Button>
				<Button
					type="primary"
					onClick={handleSubmitButtonClick}
				>
					Войти
				</Button>
			</Flex>
		</Flex>
	);
};
