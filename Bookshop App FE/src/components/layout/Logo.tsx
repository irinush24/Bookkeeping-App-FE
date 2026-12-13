import { Link } from "react-router";
import { Typography } from "@mui/material";

export default function Logo() {
	return (
		<Typography variant="h5" component={Link} to="/" sx={{ color: "text.primary", textDecoration: "none", letterSpacing: "0.05em" }}>
			BOOKSHOP
		</Typography>
	);
}
