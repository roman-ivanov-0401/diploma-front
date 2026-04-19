import { GatewayRequestError } from '../../gateway/gatewayClient';
import { authGatewayGetMe, authGatewayRefresh } from '../repository/authGateway.repository';
import type { MeUser } from '../model/types/MeUser.model';

export type AuthSessionActions = {
	getAccessToken: () => string;
	setAccessToken: (token: string) => void;
	setUser: (user: MeUser | null) => void;
	clearSession: () => void;
};

/**
 * After persisted access token is loaded: validate via `/users/me`, or refresh on 401
 * (refresh cookie is httpOnly; `PATCH /auth/refresh` still needs Bearer per CONTRACT).
 */
export async function bootstrapAuthSession(actions: AuthSessionActions): Promise<void> {
	const token = actions.getAccessToken();
	if (!token) {
		actions.setUser(null);
		return;
	}

	let needsRefresh = false;
	try {
		actions.setUser(await authGatewayGetMe(token, { notifyOnError: false }));
		return;
	} catch (e) {
		if (e instanceof GatewayRequestError && e.status === 401) {
			needsRefresh = true;
		} else {
			actions.setUser(null);
			return;
		}
	}

	if (!needsRefresh) {
		return;
	}

	try {
		const next = await authGatewayRefresh(token, { notifyOnError: false });
		actions.setAccessToken(next);
		actions.setUser(await authGatewayGetMe(next, { notifyOnError: false }));
	} catch {
		actions.clearSession();
	}
}
