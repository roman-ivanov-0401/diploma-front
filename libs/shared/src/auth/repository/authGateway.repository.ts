import { gatewayUrl } from '../../gateway/gatewayClient';
import type { LoginForm } from '../authWidget/model/types/LoginForm.model';
import type { RegisterForm } from '../authWidget/model/types/RegisterForm.model';
import type { MeUser } from '../model/types/MeUser.model';

export class GatewayHttpError extends Error {
	constructor(
		public readonly status: number,
		message: string,
	) {
		super(message);
		this.name = 'GatewayHttpError';
	}
}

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

async function readErrorBody(res: Response): Promise<string> {
	try {
		return await res.text();
	} catch {
		return res.statusText;
	}
}

export async function authGatewayLogin(body: LoginForm): Promise<string> {
	const res = await fetch(gatewayUrl('/auth/login'), {
		method: 'POST',
		credentials: 'include',
		headers: {
			Accept: 'text/plain, application/json',
			'Content-Type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify(body),
	});
	if (!res.ok) {
		throw new GatewayHttpError(res.status, await readErrorBody(res));
	}
	return normalizeAccessTokenBody(await res.text());
}

export async function authGatewayRegister(body: RegisterForm): Promise<string> {
	const res = await fetch(gatewayUrl('/auth/register'), {
		method: 'POST',
		credentials: 'include',
		headers: {
			Accept: 'text/plain, application/json',
			'Content-Type': 'application/json; charset=UTF-8',
		},
		body: JSON.stringify(body),
	});
	if (!res.ok) {
		throw new GatewayHttpError(res.status, await readErrorBody(res));
	}
	return normalizeAccessTokenBody(await res.text());
}

export async function authGatewayRefresh(accessToken: string): Promise<string> {
	const res = await fetch(gatewayUrl('/auth/refresh'), {
		method: 'PATCH',
		credentials: 'include',
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
	});
	if (!res.ok) {
		throw new GatewayHttpError(res.status, await readErrorBody(res));
	}
	return normalizeAccessTokenBody(await res.text());
}

export async function authGatewayLogout(accessToken: string): Promise<void> {
	const res = await fetch(gatewayUrl('/auth/logout'), {
		method: 'PATCH',
		credentials: 'include',
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
	});
	if (!res.ok) {
		throw new GatewayHttpError(res.status, await readErrorBody(res));
	}
}

export async function authGatewayGetMe(accessToken: string): Promise<MeUser> {
	const res = await fetch(gatewayUrl('/users/me'), {
		method: 'GET',
		credentials: 'include',
		headers: {
			Accept: 'application/json',
			Authorization: `Bearer ${accessToken}`,
		},
	});
	if (!res.ok) {
		throw new GatewayHttpError(res.status, await readErrorBody(res));
	}
	return (await res.json()) as MeUser;
}
