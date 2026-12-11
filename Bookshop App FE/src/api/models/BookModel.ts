export interface BookModel {
	id: number;
	title: string;
	author: string;
	isbn?: string | null;
	description?: string | null;
	coverUrl?: string | null;
	price: number;
	stock: number;
	createdAt: string;
}
