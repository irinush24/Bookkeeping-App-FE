import { Box, Container, IconButton, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useState } from "react";
import type { BookModel } from "../../api/models/BookModel";
import type { RequestBook } from "../../hooks/useBookRequest";
import BookCover from "../books/BookCover";
import BookActions from "../books/BookActions";

interface Props {
	books: BookModel[];
	onRequest: RequestBook;
}

export default function HeroCarousel({ books, onRequest }: Props) {
	const [index, setIndex] = useState(0);
	if (books.length === 0) return null;

	const book = books[index % books.length];
	const move = (step: number) => setIndex((i) => (i + step + books.length) % books.length);

	return (
		<Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
			<Container maxWidth="lg" sx={{ display: "flex", alignItems: "center", gap: 2 }}>
				<IconButton aria-label="previous book" onClick={() => move(-1)}>
					<ArrowBackIcon />
				</IconButton>
				<Stack
					direction={{ xs: "column-reverse", md: "row" }}
					spacing={6}
					sx={{ flex: 1, alignItems: "center", justifyContent: "space-around" }}
				>
					<Box sx={{ maxWidth: 460 }}>
						<Typography variant="h2" component="h1" gutterBottom>
							{book.title}
						</Typography>
						<Typography variant="subtitle1" gutterBottom>
							by {book.author}
						</Typography>
						{book.description && (
							<Typography color="text.secondary" sx={{ mb: 4 }}>
								{book.description}
							</Typography>
						)}
						<BookActions book={book} onRequest={onRequest} />
						<Stack direction="row" spacing={1} sx={{ mt: 5 }}>
							{books.map((b, i) => (
								<Box
									key={b.id}
									component="button"
									aria-label={`Show ${b.title}`}
									onClick={() => setIndex(i)}
									sx={{
										width: 8,
										height: 8,
										p: 0,
										border: 0,
										borderRadius: "50%",
										cursor: "pointer",
										bgcolor: i === index % books.length ? "primary.main" : "divider",
									}}
								/>
							))}
						</Stack>
					</Box>
					<BookCover book={book} width={260} />
				</Stack>
				<IconButton aria-label="next book" onClick={() => move(1)}>
					<ArrowForwardIcon />
				</IconButton>
			</Container>
		</Box>
	);
}
