'use client';

import { Button, Checkbox, Flex, Form, Input } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { ReactNode, useState } from 'react';
import { emailRule, passwordRules, requiredRule } from '../../../../form';
import { RegisterForm } from '../../model/types/RegisterForm.model';
import { useForm } from 'antd/es/form/Form';
import Link from 'antd/es/typography/Link';

const HAVE_AN_ACCOUNT_BUTTON_TEXT = 'Нет аккаунта? Зарегистрируйтесь здесь';
const REGISTER_BUTTON_TEXT = 'Зарегистрироваться';

export interface AuthWidgetRegisterFormProps {
	onAlreadyHaveAnAccount: () => void;
	onRegisterFormSubmit: (fields: RegisterForm) => void;
}

const EMAIL_LABEL = 'Почта';
const PASSWORD_LABEL = 'Пароль';
const NAME_LABEL = 'Имя';

export const AuthWidgetRegisterForm = (props: AuthWidgetRegisterFormProps): ReactNode => {
	const { onAlreadyHaveAnAccount, onRegisterFormSubmit } = props;

	const [form] = useForm<RegisterForm>();

	const [agreed, setAgreed] = useState<boolean>(false);

	const handleSubmitButtonClick = () => {
		form.submit();
	};

	return (
		<Flex vertical>
			<Form
				form={form}
				layout="vertical"
				onFinish={onRegisterFormSubmit}
			>
				<FormItem
					name="email"
					rules={[requiredRule, emailRule]}
					label={EMAIL_LABEL}
				>
					<Input placeholder="example@mail.com" />
				</FormItem>
				<FormItem
					name="name"
					rules={[requiredRule]}
					label={NAME_LABEL}
				>
					<Input placeholder="Иванов Иван" />
				</FormItem>
				<FormItem
					name="password"
					rules={[requiredRule, ...passwordRules]}
					label={PASSWORD_LABEL}
				>
					<Input.Password placeholder="********" />
				</FormItem>
			</Form>
			<Checkbox
				checked={agreed}
				onChange={(e) => setAgreed(e.target.checked)}
				style={{ paddingBottom: 16 }}
			>
				Я ознакомился(-ась) с <Link>пользовательским соглашением</Link>
			</Checkbox>
			<Flex justify="end">
				<Button
					type="link"
					onClick={onAlreadyHaveAnAccount}
				>
					{HAVE_AN_ACCOUNT_BUTTON_TEXT}
				</Button>
				<Button
					type="primary"
					onClick={handleSubmitButtonClick}
					disabled={!agreed}
				>
					{REGISTER_BUTTON_TEXT}
				</Button>
			</Flex>
		</Flex>
	);
};
