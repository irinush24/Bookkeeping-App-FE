import { useEffect, useState } from "react";
import type { BookModel } from "../api/models/BookModel";
import { booksApi, type BookSort } from "../api/clients/booksApi";

export function useBooks(search = "", sort?: BookSort, page = 1, pageSize?: number) {
	const [books, setBooks] = useState<BookModel[]>([]);
	const [totalCount, setTotalCount] = useState(0);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let live = true;
		booksApi
			.getPage({ search, sort, page, pageSize })
			.then((result) => {
				if (!live) return;
				setBooks(result.items);
				setTotalCount(result.totalCount);
				setError(null);
			})
			.catch((e: Error) => live && setError(e.message))
			.finally(() => live && setLoading(false));
		return () => {
			live = false;
		};
	}, [search, sort, page, pageSize]);

	return { books, totalCount, loading, error };
}
