import { Box, Container, Divider, Typography } from "@mui/material";
import Logo from "./Logo";

export default function Footer() {
	return (
		<Box component="footer" sx={{ bgcolor: "background.paper", py: 6, mt: "auto" }}>
			<Container maxWidth="lg">
				<Logo />
				<Divider sx={{ my: 3 }} />
				<Typography variant="body2" color="text.secondary">
					© {new Date().getFullYear()} Bookshop App. All rights reserved.
				</Typography>
			</Container>
		</Box>
	);
}
