import { Alert, Box, CircularProgress, Typography } from "@mui/material";
import type { BookModel } from "../../api/models/BookModel";
import type { RequestBook } from "../../hooks/useBookRequest";
import BookCard from "./BookCard";

interface Props {
	books: BookModel[];
	loading?: boolean;
	error?: string | null;
	onRequest: RequestBook;
}

export default function BookGrid({ books, loading, error, onRequest }: Props) {
	if (loading) return <CircularProgress sx={{ display: "block", mx: "auto" }} />;
	if (error) return <Alert severity="error">{error}</Alert>;
	if (books.length === 0)
		return (
			<Typography color="text.secondary" align="center">
				No books found.
			</Typography>
		);

	return (
		<Box
			sx={{
				display: "grid",
				gap: 4,
				gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
			}}
		>
			{books.map((book) => (
				<BookCard key={book.id} book={book} onRequest={onRequest} />
			))}
		</Box>
	);
}
