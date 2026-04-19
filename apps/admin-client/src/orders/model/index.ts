import { UploadFile } from 'antd';
import { Dayjs } from 'dayjs';

export interface OrderRow {
	id: number;
	file: UploadFile;

	type: 'print' | 'customization';

	xSize: number;
	ySize: number;
	zSize: number;
	wallThickness: number;

	userName: string;
	email: string;
	phone: string;

	status: string;

	materialId: number;
	materialName: string;
	layerThickness: number;
	fillingDensity: number;
	fillType: number;
	fillTypeName: string;
	speed: number;
	color: string;

	categoryName: string;
	categoryId: number;

	deviceId: number;
	deviceName: string;
	attachments: UploadFile[];
	description: string;

	creationDate: Dayjs;
	completionDate: Dayjs;
}

export interface OrderForm {
	files: UploadFile;

	xSize: number;
	ySize: number;
	zSize: number;
	wallThickness: number;

	materialId: number;
	layerThickness: number;
	fillingDensity: number;
	fillType: number;
	speed: number;
	color: string;

	category: string;
	device: string;
	attachments: UploadFile[];
	description: string;
}
