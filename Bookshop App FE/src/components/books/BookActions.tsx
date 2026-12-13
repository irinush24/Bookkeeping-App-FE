import { Button, Stack, type StackProps } from "@mui/material";
import type { BookModel } from "../../api/models/BookModel";
import type { RequestBook } from "../../hooks/useBookRequest";

interface Props extends StackProps {
	book: BookModel;
	onRequest: RequestBook;
	size?: "small" | "medium";
}

export default function BookActions({ book, onRequest, size = "medium", ...stack }: Props) {
	const soldOut = book.stock <= 0;
	return (
		<Stack direction="row" spacing={1} {...stack}>
			<Button variant="contained" size={size} disabled={soldOut} onClick={() => onRequest(book, "Borrow")}>
				{soldOut ? "Out of stock" : "Borrow"}
			</Button>
			{!soldOut && (
				<Button variant="outlined" size={size} onClick={() => onRequest(book, "Buy")} sx={{ bgcolor: "background.default" }}>
					Buy
				</Button>
			)}
		</Stack>
	);
}
