import { gatewayFetchJson } from '../../gateway/gatewayClient';

export interface OrderDto {
	id: number;
	created_at: string;
	completed_at: string | null;
	status_id: number | null;
	material_id: number | null;
	fill_type_id: number | null;
	user_id: number | null;
	device_id: number | null;
	category_id: number | null;
	type: string | null;
	length: number | null;
	width: number | null;
	height: number | null;
	wall_thickness: number | null;
	layer_thickness: number | null;
	filling_density: number | null;
	speed: number | null;
	color: string | null;
	name: string | null;
	description: string | null;
	/** Гость (если user_id null) — отдаёт order-microservice для модерации. */
	guest_email?: string | null;
	guest_phone?: string | null;
	guest_fullname?: string | null;
	user_fullname?: string | null;
	user_email?: string | null;
	user_phone?: string | null;
	status_name?: string | null;
	material_name?: string | null;
	fill_type_name?: string | null;
	category_name?: string | null;
	device_name?: string | null;
}

function listQuery(params?: {
	skip?: number;
	take?: number;
	status_id?: number;
	user_id?: number;
	created_from?: string;
	created_to?: string;
}): string {
	const q = new URLSearchParams();
	if (params?.skip != null) {
		q.set('skip', String(params.skip));
	}
	if (params?.take != null) {
		q.set('take', String(params.take));
	}
	if (params?.status_id != null) {
		q.set('status_id', String(params.status_id));
	}
	if (params?.user_id != null) {
		q.set('user_id', String(params.user_id));
	}
	if (params?.created_from) {
		q.set('created_from', params.created_from);
	}
	if (params?.created_to) {
		q.set('created_to', params.created_to);
	}
	const s = q.toString();
	return s ? `?${s}` : '';
}

export async function listOrders(
	accessToken: string,
	params?: {
		skip?: number;
		take?: number;
		status_id?: number;
		user_id?: number;
		created_from?: string;
		created_to?: string;
	},
): Promise<{ records: OrderDto[]; total: number }> {
	return gatewayFetchJson(`/orders${listQuery(params)}`, {
		method: 'GET',
		accessToken,
	});
}

export async function deleteOrder(accessToken: string, id: number): Promise<void> {
	await gatewayFetchJson(`/orders/${id}`, {
		method: 'DELETE',
		accessToken,
	});
}

export type CreateOrderBody = Partial<{
	category_id: number | null;
	device_id: number | null;
	material_id: number | null;
	fill_type_id: number | null;
	status_id: number | null;
	type: string | null;
	length: number | null;
	width: number | null;
	height: number | null;
	wall_thickness: number | null;
	layer_thickness: number | null;
	filling_density: number | null;
	speed: number | null;
	color: string | null;
	name: string | null;
	description: string | null;
	service_ids: number[];
	file_ids: number[];
	email: string;
	phone: string;
	fullname: string;
}>;

export async function createOrder(accessToken: string | undefined, body: CreateOrderBody): Promise<OrderDto> {
	return gatewayFetchJson('/orders', {
		method: 'POST',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}

export type OrderGalleryCoverFileDto = { id: number; path: string; type: string };

/** Файл на диске: `uploads/completed_order_cover_<orderId>.<ext>`; в БД — `File` + `File_Order`. */
export async function uploadOrderCompletedGalleryCover(
	accessToken: string,
	orderId: number,
	file: File | Blob,
	filenameForForm = 'cover.jpg',
): Promise<OrderGalleryCoverFileDto> {
	const fd = new FormData();
	fd.append('file', file, filenameForForm);
	return gatewayFetchJson(`/orders/${orderId}/gallery-cover`, {
		method: 'POST',
		accessToken,
		body: fd,
	});
}

export type OrderReviewDto = {
	id: number;
	user_id: number;
	order_id: number;
	title: string;
	content: string;
	rate: number;
};

function reviewsListQuery(params?: { skip?: number; take?: number }): string {
	const q = new URLSearchParams();
	if (params?.skip != null) {
		q.set('skip', String(params.skip));
	}
	if (params?.take != null) {
		q.set('take', String(params.take));
	}
	const s = q.toString();
	return s ? `?${s}` : '';
}

/** Публичный список отзывов к заказу (в т.ч. карточка галереи). */
export async function listOrderReviews(
	orderId: number,
	params?: { skip?: number; take?: number },
): Promise<{ records: OrderReviewDto[]; total: number }> {
	return gatewayFetchJson(`/orders/${orderId}/reviews${reviewsListQuery(params)}`, {
		method: 'GET',
	});
}

/** Только владелец заказа (см. order-microservice `createReview`). */
export async function createOrderReview(
	accessToken: string,
	orderId: number,
	body: { title: string; content: string; rate: number },
): Promise<OrderReviewDto> {
	return gatewayFetchJson(`/orders/${orderId}/reviews`, {
		method: 'POST',
		accessToken,
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body),
	});
}
