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

export function gatewayUrl(path: string): string {
	const base = getGatewayBaseUrl().replace(/\/$/, '');
	const p = path.startsWith('/') ? path : `/${path}`;
	return `${base}${p}`;
}

export type GatewayJsonOptions = RequestInit & {
	accessToken?: string;
};

export async function gatewayFetchRaw(path: string, init: GatewayJsonOptions = {}): Promise<Response> {
	const { accessToken, headers: initHeaders, ...rest } = init;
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
	const { accessToken, headers: h, ...rest } = init;
	const headers = new Headers(h);
	if (!headers.has('Accept')) {
		headers.set('Accept', 'application/json');
	}
	const res = await gatewayFetchRaw(path, {
		...rest,
		accessToken,
		headers,
	});
	if (res.status === 204) {
		return undefined as T;
	}
	const text = await res.text();
	if (!res.ok) {
		throw new GatewayRequestError(res.status, text);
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
