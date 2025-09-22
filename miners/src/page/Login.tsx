// src/Login.tsx
import React from "react";
import {
    Avatar,
    Box,
    Button,
    Container,
    CssBaseline,
    TextField,
    Typography,
    Paper,
    colors,
    useMediaQuery, useTheme
} from "@mui/material";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import bgImage from "../assets/images/background.jpg";
// import bookmark from "../assets/images/bookmark.png"
// import discord from "../assets/images/discord.png"
// import submit from "../assets/images/submit.png"
// const theme = useTheme();
// const isMobile = useMediaQuery(theme.breakpoints.down("md"));

const Login: React.FC = () => {
  return (
    <Box
        sx={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
        }}
    >
        <Box sx={{ maxWidth: { xs: "300px", sm: "1000px " } }}>
            <Typography variant="h6" fontWeight="bold" fontSize={{ xs: "1.5rem", sm: "4.5rem " }} color="white">
                <strong>MINERS UNION</strong>
            </Typography>
            <Typography variant="body1" sx={{ mt: 2 }} color="white">
                Digging deep for a better tomorrow
            </Typography>
            <Button
                variant="outlined"
                sx={{
                    mt: 4,
                    color: "white",
                    width:"240px",
                    height:"56px",
                    borderRadius:"20px",
                    borderColor: "#00ff80",
                    background: "#ffb800",
                    "&:hover": { background: "#00ff80", color: "black" },
                
                }}
                href="/register"
            >
                Login
            </Button>
            <Box>
         
            </Box>
        </Box>
    </Box>
  );
};

export default Login;


