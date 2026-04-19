/** Direct gateway URL (SSR in dev, tests, or when no Next proxy is used). */
export const GATEWAY_BASE_URL_DEFAULT = 'http://localhost:4000';

/**
 * Browser dev: same-origin prefix proxied by Next.js to the gateway (see each app’s `next.config.js` `rewrites`).
 * Must stay in sync with `source` in those rewrites.
 */
export const GATEWAY_DEV_PROXY_BASE = '/gateway';

export function getGatewayBaseUrl(): string {
	const fromEnv =
		typeof process !== 'undefined' && process.env.NEXT_PUBLIC_GATEWAY_URL
			? process.env.NEXT_PUBLIC_GATEWAY_URL.trim()
			: '';
	if (fromEnv) {
		return fromEnv;
	}
	const isDev = typeof process !== 'undefined' && process.env.NODE_ENV === 'development';
	// Client-side dev: same-origin `/gateway/*` → Next rewrites → localhost:4000 (no `window` — lib is Node types only).
	const isBrowser =
		typeof globalThis !== 'undefined' && typeof (globalThis as { window?: unknown }).window !== 'undefined';
	if (isDev && isBrowser) {
		return GATEWAY_DEV_PROXY_BASE;
	}
	return GATEWAY_BASE_URL_DEFAULT;
}
