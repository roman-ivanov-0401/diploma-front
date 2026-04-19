import { getGatewayBaseUrl } from './model/gatewayBaseUrl';

export class GatewayRequestError extends Error {
	constructor(
		public readonly status: number,
		public readonly bodyText: string,
	) {
		super(`Gateway HTTP ${status}: ${bodyText.slice(0, 200)}`);
		this.name = 'GatewayRequestError';
	}
}

export type GatewayErrorNotificationPayload = {
	status: number;
	message: string;
};

export type GatewayErrorNotifier = (payload: GatewayErrorNotificationPayload) => void;

let gatewayErrorNotifier: GatewayErrorNotifier | undefined;

export function setGatewayErrorNotifier(fn: GatewayErrorNotifier | undefined): void {
	gatewayErrorNotifier = fn;
}

function formatGatewayErrorDescription(bodyText: string): string {
	const trimmed = bodyText.trim();
	if (!trimmed) {
		return 'Пустой ответ сервера';
	}
	try {
		const j = JSON.parse(trimmed) as { message?: string | string[]; error?: string };
		if (typeof j.message === 'string') {
			return j.message;
		}
		if (Array.isArray(j.message)) {
			return j.message.join(', ');
		}
		if (typeof j.error === 'string') {
			return j.error;
		}
	} catch {
		// not JSON
	}
	if (trimmed.length > 220) {
		return `${trimmed.slice(0, 217)}…`;
	}
	return trimmed;
}

/**
 * Вызывается перед `throw new GatewayRequestError` из общего слоя gateway.
 * @param notifyOnError — `false` для ожидаемых ошибок (например 401 при восстановлении сессии).
 */
export function emitGatewayRequestFailure(
	status: number,
	bodyText: string,
	notifyOnError = true,
): never {
	if (notifyOnError) {
		try {
			gatewayErrorNotifier?.({
				status,
				message: formatGatewayErrorDescription(bodyText),
			});
		} catch {
			// не ломаем запрос из‑за сбоя в UI
		}
	}
	throw new GatewayRequestError(status, bodyText);
}

export function gatewayUrl(path: string): string {
	const base = getGatewayBaseUrl().replace(/\/$/, '');
	const p = path.startsWith('/') ? path : `/${path}`;
	return `${base}${p}`;
}

export type GatewayJsonOptions = RequestInit & {
	accessToken?: string;
	/**
	 * Когда `false`, ошибка по-прежнему пробрасывается как `GatewayRequestError`, но глобальный notifier не вызывается.
	 * @default true
	 */
	notifyOnError?: boolean;
};

export async function gatewayFetchRaw(path: string, init: GatewayJsonOptions = {}): Promise<Response> {
	const { accessToken, notifyOnError: _notify, headers: initHeaders, ...rest } = init;
	const headers = new Headers(initHeaders);
	if (accessToken) {
		headers.set('Authorization', `Bearer ${accessToken}`);
	}
	return fetch(gatewayUrl(path), {
		credentials: 'include',
		...rest,
		headers,
	});
}

export async function gatewayFetchJson<T>(path: string, init: GatewayJsonOptions = {}): Promise<T> {
	const { accessToken, notifyOnError = true, headers: h, ...rest } = init;
	const headers = new Headers(h);
	if (!headers.has('Accept')) {
		headers.set('Accept', 'application/json');
	}
	const res = await gatewayFetchRaw(path, {
		...rest,
		accessToken,
		notifyOnError,
		headers,
	});
	if (res.status === 204) {
		return undefined as T;
	}
	const text = await res.text();
	if (!res.ok) {
		emitGatewayRequestFailure(res.status, text, notifyOnError);
	}
	if (!text) {
		return undefined as T;
	}
	try {
		return JSON.parse(text) as T;
	} catch {
		return text as T;
	}
}
