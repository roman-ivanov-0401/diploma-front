import { UploadFile } from 'antd';

export interface D3OrderForm {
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
	description?: string;
}
