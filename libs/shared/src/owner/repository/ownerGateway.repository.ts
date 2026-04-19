import { gatewayFetchJson } from '../../gateway/gatewayClient';

export interface OrderStatisticsResponse {
	totalOrders: number;
	byStatus?: { status_id: number | null; name: string; count: number }[];
	series?: { period: string; count: number }[];
}

function statsQuery(params?: { from?: string; to?: string; groupBy?: 'status' | 'day' | 'week' | 'month' }): string {
	const q = new URLSearchParams();
	if (params?.from) {
		q.set('from', params.from);
	}
	if (params?.to) {
		q.set('to', params.to);
	}
	if (params?.groupBy) {
		q.set('groupBy', params.groupBy);
	}
	const s = q.toString();
	return s ? `?${s}` : '';
}

export async function fetchOwnerOrderStatistics(
	accessToken: string,
	params?: { from?: string; to?: string; groupBy?: 'status' | 'day' | 'week' | 'month' },
): Promise<OrderStatisticsResponse> {
	return gatewayFetchJson(`/owner/statistics/orders${statsQuery(params)}`, {
		method: 'GET',
		accessToken,
	});
}
