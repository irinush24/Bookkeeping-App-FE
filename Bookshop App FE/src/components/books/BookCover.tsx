import { Box, Typography } from "@mui/material";
import { useState } from "react";
import type { BookModel } from "../../api/models/BookModel";

interface Props {
	book: BookModel;
	width?: number | string;
}

export default function BookCover({ book, width = "100%" }: Props) {
	const [broken, setBroken] = useState(false);
	const showImage = book.coverUrl && !broken;

	return (
		<Box
			sx={{
				width,
				aspectRatio: "2 / 3",
				boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
				bgcolor: "#D9D3C7",
				overflow: "hidden",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
			}}
		>
			{showImage ? (
				<Box
					component="img"
					src={book.coverUrl!}
					alt={`Cover of ${book.title}`}
					onError={() => setBroken(true)}
					sx={{ width: "100%", height: "100%", objectFit: "cover" }}
				/>
			) : (
				<Typography variant="h6" sx={{ p: 2, textAlign: "center" }}>
					{book.title}
				</Typography>
			)}
		</Box>
	);
}
