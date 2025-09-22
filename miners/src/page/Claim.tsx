// src/App.tsx
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  CssBaseline,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Divider,
  Avatar,
  TextField,
} from "@mui/material";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import HowToVoteIcon from "@mui/icons-material/HowToVote";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import InfoIcon from "@mui/icons-material/Info";
import DescriptionIcon from "@mui/icons-material/Description";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import TelegramIcon from "@mui/icons-material/Telegram";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import { Style } from "@mui/icons-material";

const drawerWidth = 240;

const App: React.FC = () => {
  return (
    <Box sx={{ display: "flex" }}>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          backgroundImage: `url("/background.jpg" )`, // local background
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          color: "white",
        }}
      >
        <img
          src="/backward.png"
          style={{
            filter: "brightness(0) invert(1)", // make icon white
            height:"50px",
          }}
        >
        </img>
        <Box sx={{ mb: 4, display: "flex", justifyContent: "center" ,padding:"20px,20px"}}>
        
          <Typography variant="h4" sx={{ mt: 2, color: "#00aaff"}}>
            Timothy
            <Avatar
            src="/timothy.png"
            sx={{ width: 120, height: 120,}}
          />
          </Typography> 
          <Typography variant="subtitle1" sx={{verticalAlign:"center"}}>
            Power to the Miners Union!
          </Typography>
          <Box sx={{ textAlign: "center", mb: 4 ,padding:"20px,20px"}}>
            <Typography variant="h6">Current Votes: 345,984</Typography>
            <TextField
              defaultValue="33,000"
              size="small"
              sx={{
                mt: 2,
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "gray" },
                  "&:hover fieldset": { borderColor: "#ffb800" },
                },
              }}
            />
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#ffb800",
                color: "black",
                mt: 2,
                "&:hover": { backgroundColor: "#ffaa00" },
                display: "block",
                justifyContent: "center",
                borderRadius: "30px",
                minWidth: "150px"
              }}
            >
              Vote
            </Button>
          </Box>
        </Box>
        <Typography variant="h6" gutterBottom>
          Description
        </Typography>
        <Typography variant="body1" sx={{maxWidth:"50%",margin:"0 auto"}}>
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
        </Typography>
      </Box>
    </Box>
  );
};

export default App;