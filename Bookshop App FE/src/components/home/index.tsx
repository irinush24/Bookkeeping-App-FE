import { useBooks } from "../../hooks/useBooks";
import PageSection from "../common/PageSection";
import SectionHeader from "../common/SectionHeader";
import BookGrid from "../books/BookGrid";
import HeroCarousel from "./HeroCarousel";
import BookSpotlight from "./BookSpotlight";
import QuoteOfTheDay from "./QuoteOfTheDay";
import AllBooks from "./AllBooks";

// Book of the day changes once a day (per page load), so everyone sees the same pick.
const DAY_INDEX = Math.floor(Date.now() / 86_400_000);

export default function Home() {
	const { books, loading, error } = useBooks("", "newest"); // the BE sorts newest-first

	const bookOfTheDay = books.length ? books[DAY_INDEX % books.length] : null;

	return (
		<main>
			<HeroCarousel books={books.slice(0, 3)} />
			<PageSection id="featured" tinted>
				<SectionHeader eyebrow="Some quality items" title="New Arrivals" />
				<BookGrid books={books.slice(0, 4)} loading={loading} error={error} />
			</PageSection>
			{bookOfTheDay && <BookSpotlight title="Book Of The Day" book={bookOfTheDay} />}
			<AllBooks />
			<QuoteOfTheDay />
		</main>
	);
}
