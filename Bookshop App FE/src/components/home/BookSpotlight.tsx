import { Box, Stack, Typography } from "@mui/material";
import type { BookModel } from "../../api/models/BookModel";
import type { RequestBook } from "../../hooks/useBookRequest";
import { formatPrice } from "../../utils/format";
import PageSection from "../common/PageSection";
import BookCover from "../books/BookCover";
import BookActions from "../books/BookActions";

interface Props {
	title: string;
	book: BookModel;
	onRequest: RequestBook;
}

export default function BookSpotlight({ title, book, onRequest }: Props) {
	return (
		<PageSection tinted>
			<Stack direction={{ xs: "column", md: "row" }} spacing={8} sx={{ alignItems: "center", justifyContent: "center" }}>
				<BookCover book={book} width={300} />
				<Box sx={{ maxWidth: 420 }}>
					<Typography variant="h4" component="h2" gutterBottom>
						{title}
					</Typography>
					<Typography variant="subtitle1">by {book.author}</Typography>
					<Typography variant="h6" component="h3" gutterBottom>
						{book.title}
					</Typography>
					{book.description && (
						<Typography color="text.secondary" gutterBottom>
							{book.description}
						</Typography>
					)}
					<Typography variant="h6" color="secondary.main" sx={{ mb: 3 }}>
						{formatPrice(book.price)}
					</Typography>
					<BookActions book={book} onRequest={onRequest} />
				</Box>
			</Stack>
		</PageSection>
	);
}
