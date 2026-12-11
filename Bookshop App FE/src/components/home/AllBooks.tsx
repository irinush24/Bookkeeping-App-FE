import { Box, InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useState, type FormEvent } from "react";
import { useBooks } from "../../hooks/useBooks";
import type { RequestBook } from "../../hooks/useBookRequest";
import PageSection from "../common/PageSection";
import SectionHeader from "../common/SectionHeader";
import BookGrid from "../books/BookGrid";

export default function AllBooks({ onRequest }: { onRequest: RequestBook }) {
	const [search, setSearch] = useState("");
	const { books, loading, error } = useBooks(search);

	return (
		<PageSection id="books">
			<SectionHeader eyebrow="Our collection" title="All Books" />
			<Box
				component="form"
				role="search"
				onSubmit={(e: FormEvent<HTMLFormElement>) => {
					e.preventDefault();
					setSearch(new FormData(e.currentTarget).get("search")?.toString().trim() ?? "");
				}}
				sx={{ maxWidth: 420, mx: "auto", mb: 6 }}
			>
				<TextField
					name="search"
					fullWidth
					size="small"
					placeholder="Search by title or author, then press Enter"
					slotProps={{
						htmlInput: { "aria-label": "Search books" },
						input: {
							startAdornment: (
								<InputAdornment position="start">
									<SearchIcon />
								</InputAdornment>
							),
						},
					}}
				/>
			</Box>
			<BookGrid books={books} loading={loading} error={error} onRequest={onRequest} />
		</PageSection>
	);
}
