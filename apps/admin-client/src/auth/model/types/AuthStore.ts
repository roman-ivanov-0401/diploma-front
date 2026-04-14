import type { MeUser } from '@libs/shared';

export type AuthStoreFields = {
	accessToken: string;
	user: MeUser | null;
};

export interface AuthStore extends AuthStoreFields {
	setAccessToken: (newToken: string) => void;
	setUser: (user: MeUser | null) => void;
	clearSession: () => void;
}
