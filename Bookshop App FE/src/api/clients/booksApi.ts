import { http } from "../base/http";
import type { BookModel } from "../models/BookModel";

// The BE pages GET /books: { items, page, pageSize, totalCount }.
interface PagedResult<T> {
	items: T[];
	page: number;
	pageSize: number;
	totalCount: number;
}

export type BookSort = "title" | "author" | "price" | "price_desc" | "newest";

export const booksApi = {
	// shortcut: only the first page (BE default 20 books), add paging when the catalogue outgrows it
	getAll: async (search?: string, sort?: BookSort) =>
		(await http.get<PagedResult<BookModel>>("/books", { search: search || undefined, sort })).items,
	getById: (id: number) => http.get<BookModel>(`/books/${id}`),
};
