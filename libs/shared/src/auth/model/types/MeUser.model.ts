/** `DeliveryPoint` from CONTRACT.md (users/me). */
export interface MeDeliveryPoint {
	id: number;
	address: string;
	isSelected: boolean;
	user_id: number;
}

/** `GET /users/me` success body (CONTRACT.md). */
export interface MeUser {
	id: number;
	email: string;
	fullname: string | null;
	avatar: string | null;
	cover: string | null;
	phone: string | null;
	created_at: string;
	deliveryPoints: MeDeliveryPoint[];
}
