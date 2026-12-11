import { http } from "../base/http";
import type { BookModel } from "../models/BookModel";

export const booksApi = {
	getAll: (search?: string) =>
		http.get<BookModel[]>("/books", search ? { search } : undefined),
	getById: (id: number) => http.get<BookModel>(`/books/${id}`),
};
