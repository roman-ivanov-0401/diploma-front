import { UploadFile } from 'antd';

export interface D3OrderForm {
	// Параметры модели
	file: UploadFile;

	xSize: number;
	ySize: number;
	zSize: number;
	wallThickness: number;

	// Параметры печати
	materialId: number;
	layerThickness: number;
	fillingDensity: number;
	fillType: number;
	speed: number;
	color: string;
}
