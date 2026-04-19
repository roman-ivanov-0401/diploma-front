import { gatewayFetchJson } from '../../gateway/gatewayClient';

export interface ServiceDto {
	id: number;
	name: string;
	price: number;
	type: string;
	file: string;
	cover: string;
}

export type ServiceFileMeta = { id: number; path: string; type: string };

export type ServiceDetailDto = ServiceDto & { files?: ServiceFileMeta[] };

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

export async function listServicesPublic(
	params?: { skip?: number; take?: number; search?: string },
	accessToken?: string,
): Promise<{ records: ServiceDto[]; total: number }> {
	return gatewayFetchJson(`/services${listQuery(params)}`, {
		method: 'GET',
		accessToken,
	});
}

/** Публичный `GET /services/:id` (для модератора — с токеном). `include=files` — связанные `File` через `File_Service`. */
export async function fetchPublicServiceById(
	id: number,
	params?: { include?: 'files' },
	accessToken?: string,
): Promise<ServiceDetailDto> {
	const q = new URLSearchParams();
	if (params?.include) {
		q.set('include', params.include);
	}
	const qs = q.toString() ? `?${q.toString()}` : '';
	return gatewayFetchJson(`/services/${id}${qs}`, {
		method: 'GET',
		accessToken,
	});
}

export async function createModeratorService(
	accessToken: string,
	body: {
		name: string;
		price: number;
		type: string;
		file: string;
		cover: string;
		file_ids?: number[];
	},
): Promise<ServiceDto> {
	return gatewayFetchJson('/moderator/services', {
		method: 'POST',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

export async function patchModeratorService(
	accessToken: string,
	id: number,
	body: Partial<{
		name: string;
		price: number;
		type: string;
		file: string;
		cover: string;
		file_ids: number[];
	}>,
): Promise<ServiceDto> {
	return gatewayFetchJson(`/moderator/services/${id}`, {
		method: 'PATCH',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

export async function deleteModeratorService(accessToken: string, id: number): Promise<void> {
	await gatewayFetchJson(`/moderator/services/${id}`, {
		method: 'DELETE',
		accessToken,
	});
}
