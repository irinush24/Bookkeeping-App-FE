import { Box, Container } from "@mui/material";
import type { ReactNode } from "react";

interface Props {
	id?: string;
	/** Use the darker band colour, like the alternating stripes in the mock-up. */
	tinted?: boolean;
	children: ReactNode;
}

export default function PageSection({ id, tinted, children }: Props) {
	return (
		<Box
			component="section"
			id={id}
			sx={{ py: { xs: 6, md: 10 }, scrollMarginTop: 64, bgcolor: tinted ? "background.paper" : "background.default" }}
		>
			<Container maxWidth="lg">{children}</Container>
		</Box>
	);
}
