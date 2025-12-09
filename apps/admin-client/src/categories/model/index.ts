export interface CategoryRow {
	id: number;
	parent_category_id: number;
	parent_category_name: string;
	name: string;
}

export interface CategoryForm {
	parent_category_id: number;
	name: string;
}
