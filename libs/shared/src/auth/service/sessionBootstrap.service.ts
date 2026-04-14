import {
	authGatewayGetMe,
	authGatewayRefresh,
	GatewayHttpError,
} from '../repository/authGateway.repository';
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
		actions.setUser(await authGatewayGetMe(token));
		return;
	} catch (e) {
		if (e instanceof GatewayHttpError && e.status === 401) {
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
		const next = await authGatewayRefresh(token);
		actions.setAccessToken(next);
		actions.setUser(await authGatewayGetMe(next));
	} catch {
		actions.clearSession();
	}
}
