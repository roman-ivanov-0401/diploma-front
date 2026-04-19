export interface CategoryRow {
	id: number;
	parent_category_id: number | null;
	parent_category_name: string;
	name: string;
}

export interface CategoryForm {
	name: string;
	parent_category_id: number | null;
}
