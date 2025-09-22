import React from "react";
import { AppBar, Toolbar, Typography, Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

type AppbarProps = {
    onMenuClick: () => void;
  };
  
const TopBar: React.FC = () => {
    return (
        <AppBar position="fixed" sx={{ bgcolor: "#111", zIndex: 1201,display:"flex" }}>
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                <IconButton
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                >
                    <MenuIcon />
                </IconButton>
                {/* Left: Account */}
                <Typography variant="body1"  sx={{ flexGrow: 1, textAlign: "left" }}>4u.mu.wam</Typography>

                {/* Center: Page Title */}
                {/* <Typography variant="h6" sx={{ flexGrow: 1, textAlign: "center" }}>
                    Magor
                </Typography> */}

                {/* Right: Stats */}
                <Box display="flex" gap={3}  sx={{ flexGrow: 1, textAlign: "center" }}>
                <img
                    src="/spacecraft.png"
                    alt="spacecraft"
                    style={{
                      width: 20,
                      height: 20,
                    //   filter: "brightness(0) saturate(100%) sepia(100%) hue-rotate(45deg) saturate(7500%) brightness(100%)",

                    }}>

                    </img>
                    <Typography variant="body2">2,400 <br/>Vote Power</Typography>
                    <img
                    src="/votepower.png"
                    alt="votepower"
                    style={{
                      width: 20,
                      height: 20,
                    //   filter: "brightness(0) saturate(100%) sepia(100%) hue-rotate(45deg) saturate(7500%) brightness(100%)",

                    }}>

                    </img>
                    <Typography variant="body2">5,600 <br/>Spacecraft</Typography>
                    <Typography variant="h6" sx={{ flexGrow: 1, textAlign: "right" }}>Miners Union</Typography>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default TopBar;
// src /
//  ├─ components /
//  │   ├─ TopBar.tsx
//  │   ├─ SideNav.tsx
//  │   └─ CandidateTable.tsx
//  ├─ pages /
//  │   └─ Dashboard.tsx
//  ├─ App.tsx
//  └─ main.tsx