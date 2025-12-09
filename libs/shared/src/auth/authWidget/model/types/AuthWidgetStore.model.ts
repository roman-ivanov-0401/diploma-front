import { LoginForm } from './LoginForm.model';
import { RegisterForm } from './RegisterForm.model';

export interface AuthWidgetStoreProperties {
	loginForm: LoginForm;

	registerForm: RegisterForm;
}

export interface AuthWidgetStore extends AuthWidgetStoreProperties {
	getLoginForm: () => void;
	getRegisterForm: () => void;

	setLoginForm: (form: Pick<AuthWidgetStore, 'loginForm'>['loginForm']) => void;
	setRegisterForm: (form: Pick<AuthWidgetStore, 'registerForm'>['registerForm']) => void;
}
