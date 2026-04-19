import { emitGatewayRequestFailure, gatewayFetchJson, gatewayFetchRaw } from '../../gateway/gatewayClient';
import type { MeDeliveryPoint, MeUser } from '../../auth/model/types/MeUser.model';

export type PatchMeBody = Partial<{
	fullname: string | null;
	avatar: string | null;
	cover: string | null;
	phone: string | null;
	email: string;
}>;

export async function patchMeProfile(accessToken: string, patch: PatchMeBody): Promise<MeUser> {
	return gatewayFetchJson('/users/me', {
		method: 'PATCH',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(patch),
	});
}

export async function listMeDeliveryPoints(accessToken: string): Promise<MeDeliveryPoint[]> {
	return gatewayFetchJson('/users/me/delivery-points', {
		method: 'GET',
		accessToken,
	});
}

export async function createMeDeliveryPoint(
	accessToken: string,
	body: { address: string; isSelected: boolean },
): Promise<MeDeliveryPoint> {
	return gatewayFetchJson('/users/me/delivery-points', {
		method: 'POST',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

export async function patchMeDeliveryPoint(
	accessToken: string,
	id: number,
	patch: { address?: string; isSelected?: boolean },
): Promise<MeDeliveryPoint> {
	return gatewayFetchJson(`/users/me/delivery-points/${id}`, {
		method: 'PATCH',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(patch),
	});
}

export async function deleteMeDeliveryPoint(accessToken: string, id: number): Promise<void> {
	await gatewayFetchJson(`/users/me/delivery-points/${id}`, {
		method: 'DELETE',
		accessToken,
	});
}

export type UploadedFileMeta = { id: number; path: string; type: string };

/** `POST /files` (multipart). Returns file metadata including `path` for PATCH `/users/me`. */
export async function uploadGatewayFile(
	accessToken: string,
	file: File,
	opts?: { purpose?: 'order' | 'service'; type?: string; notifyOnError?: boolean },
): Promise<UploadedFileMeta> {
	const q = new URLSearchParams();
	if (opts?.purpose) {
		q.set('purpose', opts.purpose);
	}
	const qs = q.toString() ? `?${q.toString()}` : '';
	const form = new FormData();
	form.append('file', file);
	if (opts?.type) {
		form.append('type', opts.type);
	}
	const notifyOnError = opts?.notifyOnError !== false;
	const res = await gatewayFetchRaw(`/files${qs}`, {
		method: 'POST',
		accessToken,
		body: form,
		notifyOnError,
	});
	const text = await res.text();
	if (!res.ok) {
		emitGatewayRequestFailure(res.status, text, notifyOnError);
	}
	return JSON.parse(text) as UploadedFileMeta;
}
