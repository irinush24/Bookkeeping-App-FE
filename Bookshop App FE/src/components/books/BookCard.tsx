import { Box, Typography } from "@mui/material";
import type { BookModel } from "../../api/models/BookModel";
import type { RequestBook } from "../../hooks/useBookRequest";
import { formatPrice } from "../../utils/format";
import BookCover from "./BookCover";
import BookActions from "./BookActions";

interface Props {
	book: BookModel;
	onRequest: RequestBook;
}

export default function BookCard({ book, onRequest }: Props) {
	return (
		<Box sx={{ textAlign: "center" }}>
			<Box
				sx={{
					position: "relative",
					bgcolor: "background.paper",
					p: 3,
					mb: 2,
					// Actions show on hover/focus like the mock-up, and always on touch screens.
					"& .book-actions": { opacity: 0, transition: "opacity .2s" },
					"&:hover .book-actions, &:focus-within .book-actions": { opacity: 1 },
					"@media (hover: none)": { "& .book-actions": { opacity: 1 } },
				}}
			>
				<BookCover book={book} />
				<BookActions
					className="book-actions"
					book={book}
					onRequest={onRequest}
					size="small"
					sx={{ position: "absolute", left: 0, right: 0, bottom: 32, justifyContent: "center" }}
				/>
			</Box>
			<Typography variant="h6" component="h3" sx={{ fontSize: "1.05rem" }}>
				{book.title}
			</Typography>
			<Typography variant="body2" color="text.secondary">
				{book.author}
			</Typography>
			<Typography color="secondary.main" sx={{ mt: 0.5 }}>
				{formatPrice(book.price)}
			</Typography>
		</Box>
	);
}
