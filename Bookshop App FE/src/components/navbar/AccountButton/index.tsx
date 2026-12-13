import { Button, Divider, Menu, MenuItem, Typography } from "@mui/material";
import { useState } from "react";
import PersonIcon from "@mui/icons-material/Person";
import { useAuth } from "../../../context/AuthContext";

export default function AccountButton() {
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const isOpen = Boolean(anchorEl);

	const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const { user, logout } = useAuth();
	const username = user?.email.split("@")[0];

	return (
		<>
			<Button
				aria-label="account"
				variant="text"
				startIcon={<PersonIcon />}
				onClick={handleClick}
				sx={{ color: "text.primary" }}
			>
				Account
			</Button>
			<Menu
				anchorEl={anchorEl}
				open={isOpen}
				onClose={handleClose}
				anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
				transformOrigin={{ vertical: "top", horizontal: "left" }}
				// Same width as the Account button, so the menu lines up under it
				slotProps={{ paper: { sx: { width: anchorEl?.offsetWidth } } }}
			>
				<Typography
					component="li"
					variant="body2"
					color="text.secondary"
					title={user?.email}
					sx={{ px: 2, py: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
				>
					{username}
				</Typography>
				<Divider />
				<MenuItem onClick={logout} sx={{ color: "primary.main" }}>
					Logout
				</MenuItem>
			</Menu>
		</>
	);
}
