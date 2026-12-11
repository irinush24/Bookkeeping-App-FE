import { Box, Stack, Typography } from "@mui/material";
import type { BookModel } from "../../api/models/BookModel";
import { formatPrice } from "../../utils/format";
import PageSection from "../common/PageSection";
import BookCover from "../books/BookCover";

interface Props {
	title: string;
	book: BookModel;
}

export default function BookSpotlight({ title, book }: Props) {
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
					<Typography variant="h6" color="secondary.main">
						{formatPrice(book.price)}
					</Typography>
				</Box>
			</Stack>
		</PageSection>
	);
}
