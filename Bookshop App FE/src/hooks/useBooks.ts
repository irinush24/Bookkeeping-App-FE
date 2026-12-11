import { useEffect, useState } from "react";
import { booksApi } from "../api/clients/booksApi";
import type { BookModel } from "../api/models/BookModel";

export function useBooks(search = "") {
	const [books, setBooks] = useState<BookModel[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let live = true;
		booksApi
			.getAll(search)
			.then((result) => live && (setBooks(result), setError(null)))
			.catch((e: Error) => live && setError(e.message))
			.finally(() => live && setLoading(false));
		return () => {
			live = false;
		};
	}, [search]);

	return { books, loading, error };
}
