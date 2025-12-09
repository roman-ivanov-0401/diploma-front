import { Rule } from 'antd/es/form';
import {
	NOT_VALID_EMAIL_MESSAGE,
	NOT_VALID_PASSWORD_LENGTH,
	NOT_VALID_PASSWORD_SYMBOLS_MESSAGE,
	REQUIRED_FIELD_MESSAGE,
} from './validationMessages.constant';

export const requiredRule: Rule = {
	required: true,
	message: REQUIRED_FIELD_MESSAGE,
};

export const emailRule: Rule = {
	pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
	message: NOT_VALID_EMAIL_MESSAGE,
};

export const passwordRules: Rule[] = [
	{ min: 8, message: NOT_VALID_PASSWORD_LENGTH },
	{
		pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
		message: NOT_VALID_PASSWORD_SYMBOLS_MESSAGE,
	},
];
