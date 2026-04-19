import { emitGatewayRequestFailure, gatewayUrl } from '../../gateway/gatewayClient';
import type { LoginForm } from '../authWidget/model/types/LoginForm.model';
import type { RegisterForm } from '../authWidget/model/types/RegisterForm.model';
import type { MeUser } from '../model/types/MeUser.model';

export type AuthGatewayCallOptions = {
	/**
	 * Когда `false`, ошибка всё равно выбрасывается, но глобальный notifier не вызывается.
	 * @default true
	 */
	notifyOnError?: boolean;
};

function normalizeAccessTokenBody(text: string): string {
	const t = text.trim();
	if (t.startsWith('"') && t.endsWith('"')) {
		try {
			return JSON.parse(t) as string;
		} catch {
			return t.slice(1, -1);
		}
	}
	return t;
}

export async function authGatewayLogin(body: LoginForm, opts?: AuthGatewayCallOptions): Promise<string> {
	const notifyOnError = opts?.notifyOnError !== false;
	const res = await fetch(gatewayUrl('/auth/login'), {
		method: 'POST',
		credentials: 'include',
		headers: {
			Accept: 'text/plain, application/json',
			'Content-Type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify(body),
	});
	const text = await res.text();
	if (!res.ok) {
		emitGatewayRequestFailure(res.status, text, notifyOnError);
	}
	return normalizeAccessTokenBody(text);
}

export async function authGatewayRegister(body: RegisterForm, opts?: AuthGatewayCallOptions): Promise<string> {
	const notifyOnError = opts?.notifyOnError !== false;
	const res = await fetch(gatewayUrl('/auth/register'), {
		method: 'POST',
		credentials: 'include',
		headers: {
			Accept: 'text/plain, application/json',
			'Content-Type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify(body),
	});
	const text = await res.text();
	if (!res.ok) {
		emitGatewayRequestFailure(res.status, text, notifyOnError);
	}
	return normalizeAccessTokenBody(text);
}

export async function authGatewayRefresh(accessToken: string, opts?: AuthGatewayCallOptions): Promise<string> {
	const notifyOnError = opts?.notifyOnError !== false;
	const res = await fetch(gatewayUrl('/auth/refresh'), {
		method: 'PATCH',
		credentials: 'include',
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
	});
	const text = await res.text();
	if (!res.ok) {
		emitGatewayRequestFailure(res.status, text, notifyOnError);
	}
	return normalizeAccessTokenBody(text);
}

export async function authGatewayLogout(accessToken: string, opts?: AuthGatewayCallOptions): Promise<void> {
	const notifyOnError = opts?.notifyOnError !== false;
	const res = await fetch(gatewayUrl('/auth/logout'), {
		method: 'PATCH',
		credentials: 'include',
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
	});
	if (!res.ok) {
		const text = await res.text();
		emitGatewayRequestFailure(res.status, text, notifyOnError);
	}
}

export async function authGatewayGetMe(accessToken: string, opts?: AuthGatewayCallOptions): Promise<MeUser> {
	const notifyOnError = opts?.notifyOnError !== false;
	const res = await fetch(gatewayUrl('/users/me'), {
		method: 'GET',
		credentials: 'include',
		headers: {
			Accept: 'application/json',
			Authorization: `Bearer ${accessToken}`,
		},
	});
	const text = await res.text();
	if (!res.ok) {
		emitGatewayRequestFailure(res.status, text, notifyOnError);
	}
	return JSON.parse(text) as MeUser;
}
