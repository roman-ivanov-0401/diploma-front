import { gatewayFetchJson } from '../../gateway/gatewayClient';

export type ModeratorResource = 'categories' | 'devices' | 'fill-types' | 'materials' | 'statuses';

function listQuery(params?: { skip?: number; take?: number; search?: string }): string {
	const q = new URLSearchParams();
	if (params?.skip != null) {
		q.set('skip', String(params.skip));
	}
	if (params?.take != null) {
		q.set('take', String(params.take));
	}
	if (params?.search) {
		q.set('search', params.search);
	}
	const s = q.toString();
	return s ? `?${s}` : '';
}

export async function moderatorList<T>(
	accessToken: string,
	resource: ModeratorResource,
	params?: { skip?: number; take?: number; search?: string },
): Promise<{ records: T[]; total: number }> {
	return gatewayFetchJson(`/moderator/${resource}${listQuery(params)}`, {
		method: 'GET',
		accessToken,
	});
}

export async function moderatorCreate(
	accessToken: string,
	resource: ModeratorResource,
	body: Record<string, unknown>,
): Promise<unknown> {
	return gatewayFetchJson(`/moderator/${resource}`, {
		method: 'POST',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

export async function moderatorGetOne(
	accessToken: string,
	resource: ModeratorResource,
	id: number,
): Promise<unknown> {
	return gatewayFetchJson(`/moderator/${resource}/${id}`, {
		method: 'GET',
		accessToken,
	});
}

export async function moderatorPatch(
	accessToken: string,
	resource: ModeratorResource,
	id: number,
	body: Record<string, unknown>,
): Promise<unknown> {
	return gatewayFetchJson(`/moderator/${resource}/${id}`, {
		method: 'PATCH',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

export async function moderatorDelete(accessToken: string, resource: ModeratorResource, id: number): Promise<void> {
	await gatewayFetchJson(`/moderator/${resource}/${id}`, {
		method: 'DELETE',
		accessToken,
	});
}
