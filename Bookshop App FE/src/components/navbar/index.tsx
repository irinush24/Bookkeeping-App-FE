import { AppBar, Button, Container, Stack, Toolbar } from "@mui/material";
import { Link } from "react-router";
import AccountButton from "./AccountButton";
import Logo from "../layout/Logo";

const links = [
	{ label: "Home", to: "/" },
	{ label: "Books", to: "/books" },
	{ label: "My Books", to: "/my-books" },
];

export default function Navbar() {
	return (
		<AppBar position="sticky" elevation={0} color="inherit" sx={{ bgcolor: "background.default", borderBottom: 1, borderColor: "divider" }}>
			<Container maxWidth="lg">
				<Toolbar disableGutters sx={{ gap: 2 }}>
					<Logo />
					<Stack component="nav" direction="row" sx={{ flexGrow: 1, justifyContent: "center" }}>
						{links.map((link) => (
							<Button key={link.to} component={Link} to={link.to} size="small" sx={{ color: "text.primary", display: { xs: "none", md: "inline-flex" } }}>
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
