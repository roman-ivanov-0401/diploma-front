import { gatewayFetchJson, gatewayUrl } from '../../gateway/gatewayClient';
import { getGatewayBaseUrl } from '../../gateway/model/gatewayBaseUrl';

export interface GalleryListResponse {
	total: number;
	records: { id: number; cover: string; name: string; isInFavorite: boolean }[];
}

export interface GalleryItemDto {
	orderName: string;
	dateIn: string;
	dateOut: string;
	description: string;
	review: { content: string; score: number };
	/** Порядок: один файл `3d`, затем все `image` из `File_Order` (см. CONTRACT). */
	slider: string[];
	/** Владелец заказа и JWT; форма отзыва — `POST /orders/:orderId/reviews`. */
	canSubmitReview: boolean;
	otherUsersOrders: { id: number; cover: string; name: string; isLiked: boolean }[];
}

/** Поля завершённого заказа для предзаполнения формы на странице заказа. */
export type GalleryOrderTemplateDto =
	| {
			orderType: 'print';
			sourceOrderId: number;
			length: number | null;
			width: number | null;
			height: number | null;
			wallThickness: number | null;
			materialId: number | null;
			layerThickness: number | null;
			fillingDensity: number | null;
			fillTypeId: number | null;
			speed: number | null;
			color: string | null;
			description: string | null;
			orderName: string | null;
	  }
	| {
			orderType: 'customization';
			sourceOrderId: number;
			categoryId: number | null;
			deviceId: number | null;
			description: string | null;
			orderName: string | null;
	  };

export interface CatalogListResponse {
	total: number;
	records: { id: number; cover: string; name: string; price: number; isInFavorite: boolean }[];
}

export interface CategoryTreeAntNode {
	title: string;
	key: string;
	children?: CategoryTreeAntNode[];
}

export interface CabinetInfoDto {
	fullname: string;
	avatar: string;
	cover: string;
	email: string;
	phone: string;
	deliveryPoints: { id: number; address: string; date: string }[];
	ordersHistory: { id: number; name: string; date: string; description: string }[];
	favorites: {
		orders: { id: number; cover: string; name: string; isLiked: boolean }[];
		services: { id: number; imageSrc: string; name: string; price: number; isLiked: boolean }[];
	};
}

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

export async function fetchGalleryList(
	params: { skip?: number; take?: number; search?: string },
	accessToken?: string,
): Promise<GalleryListResponse> {
	return gatewayFetchJson(`/gallery${listQuery(params)}`, {
		method: 'GET',
		accessToken,
	});
}

export async function fetchGalleryItem(
	id: number,
	accessToken?: string,
	options?: { notifyOnError?: boolean },
): Promise<GalleryItemDto> {
	return gatewayFetchJson(`/gallery/${id}`, {
		method: 'GET',
		accessToken,
		notifyOnError: options?.notifyOnError ?? true,
	});
}

export async function fetchGalleryOrderTemplate(
	orderId: number,
	accessToken?: string,
): Promise<GalleryOrderTemplateDto> {
	return gatewayFetchJson(`/gallery/${orderId}/order-template`, {
		method: 'GET',
		accessToken,
	});
}

export async function addFavoriteOrder(accessToken: string, orderId: number): Promise<void> {
	await gatewayFetchJson(`/favorites/orders/${orderId}`, {
		method: 'POST',
		accessToken,
	});
}

export async function removeFavoriteOrder(accessToken: string, orderId: number): Promise<void> {
	await gatewayFetchJson(`/favorites/orders/${orderId}`, {
		method: 'DELETE',
		accessToken,
	});
}

export async function fetchCatalog(accessToken?: string): Promise<CatalogListResponse> {
	return gatewayFetchJson('/catalog', {
		method: 'GET',
		accessToken,
	});
}

export async function fetchCategoryTreePublic(): Promise<CategoryTreeAntNode[]> {
	return gatewayFetchJson('/category/tree', {
		method: 'GET',
	});
}

export async function fetchCabinet(accessToken?: string): Promise<CabinetInfoDto> {
	return gatewayFetchJson('/cabinet', {
		method: 'GET',
		accessToken,
	});
}

/** Prefix relative media paths with gateway origin for <img src>. */
export function resolveGatewayAssetUrl(pathOrUrl: string): string {
	if (!pathOrUrl) {
		return pathOrUrl;
	}
	if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://') || pathOrUrl.startsWith('data:')) {
		return pathOrUrl;
	}
	const base = getGatewayBaseUrl().replace(/\/$/, '');
	const p = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
	return `${base}${p}`;
}

export { gatewayUrl };
