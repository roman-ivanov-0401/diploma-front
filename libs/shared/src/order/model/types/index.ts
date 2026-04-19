import { Dayjs } from 'dayjs';

export interface Order {
	id: number;
	name: string;
	cover: string;
	/** Для галереи / каталога: есть ли у текущего пользователя в избранном. */
	isInFavorite?: boolean;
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
