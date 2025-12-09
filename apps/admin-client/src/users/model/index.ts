import { Dayjs } from 'dayjs';

export interface DeliveryPoint {
	id: number;
	creation_date: Dayjs;
	address: string;
}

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
