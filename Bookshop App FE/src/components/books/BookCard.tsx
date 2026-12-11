import { Box, Typography } from "@mui/material";
import type { BookModel } from "../../api/models/BookModel";
import { formatPrice } from "../../utils/format";
import BookCover from "./BookCover";

interface Props {
	book: BookModel;
}

export default function BookCard({ book }: Props) {
	return (
		<Box sx={{ textAlign: "center" }}>
			<Box
				sx={{
					bgcolor: "background.paper",
					p: 3,
					mb: 2,
				}}
			>
				<BookCover book={book} />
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
