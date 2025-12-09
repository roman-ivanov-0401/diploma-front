import { Dayjs } from 'dayjs';

export interface Order {
	id: number;
	name: string;
	cover: string;
}

export interface Service {
	id: number;
	name: string;
	imageSrc: string;
	imageAlt: string;
	price: number;
}

export interface DeliveryPoint {
	id: number;
	address: string;
	date: Dayjs;
}
