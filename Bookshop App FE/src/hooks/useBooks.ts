import { useEffect, useState } from "react";
import type { BookModel } from "../api/models/BookModel";
import { booksApi, type BookSort } from "../api/clients/booksApi";

export function useBooks(search = "", sort?: BookSort) {
	const [books, setBooks] = useState<BookModel[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let live = true;
		booksApi
			.getAll(search, sort)
			.then((result) => live && (setBooks(result), setError(null)))
			.catch((e: Error) => live && setError(e.message))
			.finally(() => live && setLoading(false));
		return () => {
			live = false;
		};
	}, [search, sort]);

	return { books, loading, error };
}
