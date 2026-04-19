import { gatewayFetchJson } from '../../gateway/gatewayClient';

export interface UserPublicDto {
	id: number;
	created_at: string;
	email: string;
	fullname: string | null;
	avatar: string | null;
	cover: string | null;
	phone: string | null;
}

function listQuery(params?: { skip?: number; take?: number; email?: string; role_id?: number }): string {
	const q = new URLSearchParams();
	if (params?.skip != null) {
		q.set('skip', String(params.skip));
	}
	if (params?.take != null) {
		q.set('take', String(params.take));
	}
	if (params?.email) {
		q.set('email', params.email);
	}
	if (params?.role_id != null) {
		q.set('role_id', String(params.role_id));
	}
	const s = q.toString();
	return s ? `?${s}` : '';
}

export async function listAdminUsers(
	accessToken: string,
	params?: { skip?: number; take?: number; email?: string; role_id?: number },
): Promise<{ records: UserPublicDto[]; total: number }> {
	return gatewayFetchJson(`/admin/users${listQuery(params)}`, {
		method: 'GET',
		accessToken,
	});
}

export async function patchAdminUser(
	accessToken: string,
	id: number,
	body: Partial<{ fullname: string | null; avatar: string | null; cover: string | null; phone: string | null; email: string }>,
): Promise<UserPublicDto> {
	return gatewayFetchJson(`/admin/users/${id}`, {
		method: 'PATCH',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}
