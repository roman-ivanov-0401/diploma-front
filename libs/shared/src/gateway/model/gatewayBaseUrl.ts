/** Default matches diploma-back gateway dev port (see docs/CONTRACT.md). */
export const GATEWAY_BASE_URL_DEFAULT = 'http://localhost:4000';

export function getGatewayBaseUrl(): string {
	const fromEnv =
		typeof process !== 'undefined' && process.env.NEXT_PUBLIC_GATEWAY_URL
			? process.env.NEXT_PUBLIC_GATEWAY_URL.trim()
			: '';
	return fromEnv || GATEWAY_BASE_URL_DEFAULT;
}
