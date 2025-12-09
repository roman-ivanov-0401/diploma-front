export type AuthStoreFields = {
	accessToken: string;
};

export interface AuthStore extends AuthStoreFields {
	setAccessToken: (newToken: string) => void;
}
