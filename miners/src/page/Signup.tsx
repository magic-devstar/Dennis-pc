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
      <Box sx={{ maxWidth: { xs: "300px", sm: "700px" }, height:"800px" }}>
        <Typography variant="h6" fontWeight="bold" fontSize={{ xs: "1.5rem", sm: "4.5rem " }} color="white">
            <strong>MINERS UNION</strong>
        </Typography>
        <Typography variant="h1" fontWeight="bold" fontSize={{ xs: "1.5rem", sm: "2.5rem " }} color="white">
            Digging deep for a better tomorrow
        </Typography>
        <Typography variant="body1" sx={{ mt: 2 }} color="white">
          The Miners Union is striving to bring power to the players.
					<br/>By mining NFT Points in Alien Worlds you will receive Voting Power, Spacecrafts and CPU.
					<br/>
          Voting Power can be used to influence elections in Alien Worlds. Spacecrafts can be used to get some TLM from Missions and the CPU can be used however you like.
					<br/>
          To ensure that we have a bot and multiaccount free environment our inspectors check each wallet manually before they are accepted as a member in the Miners Union. 
					<br/>
					<br/>No matter the outcome, this takes time. Requests are usually processed within 24 hours.
					<br/>
          To sign up there is a fee of 50 Trilium. This fee is in place to discourage bots from spamming us with join requests as well as to reward our inspectors for their work. 
					<br/>This fee will not be refunded regardless of the outcome.
        </Typography>
        <Button
          variant="outlined"
          sx={{
            mt: 4,
            color: "white",
            width: "29	0px",
            height: "56px",
            borderRadius: "20px",
            borderColor: "#00ff80",
            background: "blue",
            "&:hover": { background: "#00ff80", color: "black" },
          }}
          href="/dashboard/claim"
        >
         SEND JOIN REQUEST (50 TLM)
        </Button>
         
      </Box>
    </Box>
  );
};

export default Login;
