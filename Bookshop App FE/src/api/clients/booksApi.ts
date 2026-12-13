import { http } from "../base/http";
import type { BookModel } from "../models/BookModel";

// The BE pages GET /books: { items, page, pageSize, totalCount }.
export interface PagedResult<T> {
	items: T[];
	page: number;
	pageSize: number;
	totalCount: number;
}

export type BookSort = "title" | "author" | "price" | "price_desc" | "newest";

export interface BookQuery {
	search?: string;
	sort?: BookSort;
	page?: number;
	/** BE default 20, max 100. */
	pageSize?: number;
}

export const booksApi = {
	getPage: ({ search, ...rest }: BookQuery = {}) =>
		http.get<PagedResult<BookModel>>("/books", { search: search || undefined, ...rest }),
	getById: (id: number) => http.get<BookModel>(`/books/${id}`),
};
