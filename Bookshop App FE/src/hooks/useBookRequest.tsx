import { useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import { requestsApi } from "../api/clients/requestsApi";
import type { BookModel } from "../api/models/BookModel";
import type { RequestType } from "../api/models/RequestModel";

export type RequestBook = (book: BookModel, type: RequestType) => void;

// One handler + one snackbar shared by every Borrow/Buy button on a page.
export function useBookRequest() {
	const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

	const requestBook: RequestBook = (book, type) => {
		requestsApi
			.create(book.id, type)
			.then(() => setFeedback({ ok: true, text: `${type} request sent for "${book.title}".` }))
			.catch((e: Error) => setFeedback({ ok: false, text: e.message }));
	};

	const snackbar = (
		<Snackbar open={!!feedback} autoHideDuration={4000} onClose={() => setFeedback(null)}>
			<Alert severity={feedback?.ok ? "success" : "error"} onClose={() => setFeedback(null)}>
				{feedback?.text}
			</Alert>
		</Snackbar>
	);

	return { requestBook, snackbar };
}
