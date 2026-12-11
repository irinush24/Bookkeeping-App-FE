import AppBar from "@mui/material/AppBar"
import React from "react";
import {Box, IconButton, Menu, MenuItem, Toolbar, Tooltip, Typography} from "@mui/material";
import {useAuth} from "../../context/AuthContext.tsx";

export default function Navbar() {
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null)
    const {user} = useAuth();
    const settings = ["Profile", "Logout"]

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
      setAnchorElUser(null);
    };

    return (
        <AppBar position="static">
            <Toolbar>
                <Box sx={{flexGrow : 0}}>
                    <Tooltip title = "User options">
                        <IconButton onClick={handleOpenUserMenu} sx ={{p: 0}}>
                            {user?.picture}
                        </IconButton>
                    </Tooltip>
                    <Menu
                        id = "menu-user-appbar"
                        anchorEl={anchorElUser}
                        anchorOrigin={{vertical : "top", horizontal: "right"}}
                        keepMounted
                        transformOrigin = {{vertical: "top", horizontal: "right"}}
                        open={Boolean(anchorElUser)}
                        onClose = {handleCloseUserMenu}
                    >
                        {settings.map((setting) => (
                            <MenuItem key={setting} onClick = {handleCloseUserMenu}>
                                <Typography sx = {{textAlign: 'center' }}>
                                    {setting}
                                </Typography>
                        </MenuItem>
                        ))}
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
}