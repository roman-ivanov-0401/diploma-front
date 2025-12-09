import { UploadFile } from 'antd';

export interface CustomizationForm {
	category: string;
	device: string;
	attachments: UploadFile[];
	description: string;
}
