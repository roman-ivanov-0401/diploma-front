import { UploadFile } from 'antd';

export interface ServiceRow {
	id: number;
	file: UploadFile;

	name: string;
	type: 'print' | 'customization';
	cover: string;
	price: number;

	xSize: number;
	ySize: number;
	zSize: number;
	wallThickness: number;

	materialId: number;
	materialName: string;
	layerThickness: number;
	fillingDensity: number;
	fillType: number;
	speed: number;
	color: string;

	categoryName: string;
	categoryId: number;

	deviceId: number;
	deviceName: string;
	attachments: UploadFile[];
	description: string;
}

export interface ServiceForm {
	name: string;
	cover: string;
	price: number;

	file?: UploadFile;
	xSize?: number;
	ySize?: number;
	zSize?: number;
	wallThickness?: number;

	materialId?: number;
	layerThickness?: number;
	fillingDensity?: number;
	fillType?: number;
	speed?: number;
	color?: string;

	category?: string;
	device?: string;
	attachments?: UploadFile[];
	description?: string;
}
