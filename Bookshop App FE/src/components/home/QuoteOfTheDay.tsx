import { Typography } from "@mui/material";
import PageSection from "../common/PageSection";
import SectionHeader from "../common/SectionHeader";

export default function QuoteOfTheDay() {
	return (
		<PageSection>
			<SectionHeader title="Quote Of The Day" />
			<Typography variant="h6" component="blockquote" align="center" sx={{ fontStyle: "italic", maxWidth: 640, mx: "auto" }}>
				“The more that you read, the more things you will know. The more that you learn, the more places
				you'll go.”
			</Typography>
			<Typography variant="subtitle1" align="center" sx={{ mt: 2 }}>
				Dr. Seuss
			</Typography>
		</PageSection>
	);
}
