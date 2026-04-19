import type { DeliveryPoint } from '@libs/shared';

export type { DeliveryPoint };

export interface UserRow {
	id: number;
	fullname: string;
	email: string;
	avatar: string;
	cover: string;
	phone: string;
	deliveryPoints: DeliveryPoint[];
}

export interface UserForm {
	fullname: string;
	email: string;
	avatar: string;
	cover: string;
	phone: string;
	deliveryPoints: DeliveryPoint[];
}
