import { Box, InputAdornment, Pagination, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useState, type FormEvent } from "react";
import { useBooks } from "../../hooks/useBooks";
import { useBookRequest } from "../../hooks/useBookRequest";
import PageSection from "../common/PageSection";
import SectionHeader from "../common/SectionHeader";
import BookGrid from "../books/BookGrid";

// 12 fills whole rows at 2, 3, 4 and 6 columns.
const PAGE_SIZE = 12;

export default function AllBooks() {
	const { requestBook, snackbar } = useBookRequest();
	const [search, setSearch] = useState("");
	const [page, setPage] = useState(1);
	// Searches on every keystroke; useBooks ignores answers that arrive after a newer search.
	const { books, totalCount, loading, error } = useBooks(search.trim(), undefined, page, PAGE_SIZE);
	const pageCount = Math.ceil(totalCount / PAGE_SIZE);

	const goToPage = (next: number) => {
		setPage(next);
		document.getElementById("books")?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<main>
			<PageSection id="books">
				<SectionHeader eyebrow="Our collection" title="All Books" />
				<Box
					component="form"
					role="search"
					onSubmit={(e: FormEvent<HTMLFormElement>) => e.preventDefault()}
					sx={{ maxWidth: 420, mx: "auto", mb: 6 }}
				>
					<TextField
						name="search"
						type="search"
						value={search}
						onChange={(e) => {
							setSearch(e.target.value);
							setPage(1);
						}}
						fullWidth
						size="small"
						placeholder="Search by title, author or genre"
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
				<BookGrid books={books} loading={loading} error={error} onRequest={requestBook} />
				{pageCount > 1 && !error && (
					<Pagination
						count={pageCount}
						page={page}
						onChange={(_, next) => goToPage(next)}
						shape="rounded"
						sx={{ mt: 6, display: "flex", justifyContent: "center" }}
					/>
				)}
			</PageSection>
			{snackbar}
		</main>
	);
}
