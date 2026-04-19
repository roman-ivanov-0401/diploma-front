import { gatewayFetchJson } from '../../gateway/gatewayClient';

export type PublicPaginated<T> = { records: T[]; total: number };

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

export function fetchPublicMaterials(params?: { skip?: number; take?: number }): Promise<PublicPaginated<{ id: number; name: string }>> {
	return gatewayFetchJson(`/refs/materials${listQuery(params)}`, { method: 'GET' });
}

export function fetchPublicFillTypes(params?: { skip?: number; take?: number }): Promise<PublicPaginated<{ id: number; name: string }>> {
	return gatewayFetchJson(`/refs/fill-types${listQuery(params)}`, { method: 'GET' });
}

export function fetchPublicDevices(params?: { skip?: number; take?: number }): Promise<PublicPaginated<{ id: number; name: string }>> {
	return gatewayFetchJson(`/refs/devices${listQuery(params)}`, { method: 'GET' });
}

export function fetchPublicCategories(params?: {
	skip?: number;
	take?: number;
	search?: string;
}): Promise<PublicPaginated<{ id: number; name: string; parent_category_id: number | null }>> {
	return gatewayFetchJson(`/refs/categories${listQuery(params)}`, { method: 'GET' });
}
