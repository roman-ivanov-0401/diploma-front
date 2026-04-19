export {
	GATEWAY_BASE_URL_DEFAULT,
	GATEWAY_DEV_PROXY_BASE,
	getGatewayBaseUrl,
} from './model/gatewayBaseUrl';
export type { GatewayErrorNotificationPayload, GatewayErrorNotifier } from './gatewayClient';
export {
	GatewayRequestError,
	gatewayFetchJson,
	gatewayFetchRaw,
	gatewayUrl,
	setGatewayErrorNotifier,
} from './gatewayClient';
