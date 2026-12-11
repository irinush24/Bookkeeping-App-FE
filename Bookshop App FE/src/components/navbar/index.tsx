import { AppBar, Button, Container, Stack, Toolbar } from "@mui/material";
import AccountButton from "./AccountButton";
import Logo from "../layout/Logo";

const links = [
	{ label: "Home", href: "#" },
	{ label: "New Arrivals", href: "#featured" },
	{ label: "Books", href: "#books" },
];

export default function Navbar() {
	return (
		<AppBar position="sticky" elevation={0} color="inherit" sx={{ bgcolor: "background.default", borderBottom: 1, borderColor: "divider" }}>
			<Container maxWidth="lg">
				<Toolbar disableGutters sx={{ gap: 2 }}>
					<Logo />
					<Stack component="nav" direction="row" sx={{ flexGrow: 1, justifyContent: "center" }}>
						{links.map((link) => (
							<Button key={link.href} href={link.href} size="small" sx={{ color: "text.primary", display: { xs: "none", md: "inline-flex" } }}>
								{link.label}
							</Button>
						))}
					</Stack>
					<AccountButton />
				</Toolbar>
			</Container>
		</AppBar>
	);
}
