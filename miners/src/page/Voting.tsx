// src/App.tsx
import React from "react";
import {
  Box,
  Typography,
  Avatar,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Grid,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
const candidates = [
  { rank: 1, name: "Timothy", wallet: "bak2w.wam", votes: 345984, img: "/timothy.png" },
  { rank: 2, name: "Nina", wallet: "daed2.wam", votes: 234221, img: "/nina.png" },
  { rank: 3, name: "Jürgen", wallet: "4u.2a.wam", votes: 165722, img: "/jurgen.png" },
];
const App: React.FC = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url("/background.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        p: 4,
      }}
    >
      {/* Title */}
      <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
        Magor
      </Typography>
      {/* Planet Info + Spotlight */}
      <Grid container spacing={4} alignItems="center">
        {/* Planet Info */}
        <Grid   size={6}>
          <Avatar
            src="/map1.png"
            sx={{ width: 160, height: 160, mb: 2 }}
            variant="circular"
          />
          <Typography>Union Vote Power: 1,500,000</Typography>
          <Typography>Received Support: 600k TLM</Typography>
        </Grid>
        {/* Candidate Spotlight */}
        <Grid   size={6}>
        <Card sx={{ background: "none"}}>
    <CardContent sx={{ textAlign: "center" }}>
      <Avatar
        src="/timothy.png"
        sx={{ width: 80, height: 80, margin: "0 auto" }}
      />
      <Typography variant="h6" sx={{ mt: 1 }}>
        Timothy
      </Typography>
      {/* Row for slogan + More button */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mt: 1,
          gap: 2, // spacing between text and button
        }}
      >
        <Typography variant="body2" sx={{ color: "#ccc" }}>
          Power to the Miners Union!
          <br/>Candidate Name
        </Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#444",
            "&:hover": { backgroundColor: "#555" },
            fontSize: "0.8rem",
            borderRadius: "20px",
            px: 3,
          }}
        >
          More
        </Button>
      </Box>
    </CardContent>
  </Card>
        </Grid>
      </Grid>
      {/* Voting Section */}
      <Box sx={{ mt: 6, textAlign: "center" }}>
        <Typography variant="h6" gutterBottom>
          Vote for the candidates you like
        </Typography>
        <Grid container spacing={2} justifyContent="center">
          {[1, 2, 3].map((num) => (
            <Grid  key={num}>
              <FormControl sx={{ minWidth: 160 }}>
                <InputLabel>Candidate {num}</InputLabel>
                <Select defaultValue="">
                  <MenuItem value="">None</MenuItem>
                  {candidates.map((c) => (
                    <MenuItem key={c.name} value={c.name}>
                      {c.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          ))}
          {/* Votes Input */}
          <Grid >
            <TextField
              defaultValue="33000"
              label="Votes"
              type="number"
              sx={{
                input: { color: "white" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "white" },
                  "&:hover fieldset": { borderColor: "white" },
                  borderRadius:"200px"
                },
              }}
            />
          </Grid>
        </Grid>
        {/* Vote Button */}
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#ffb800",
            color: "black",
            mt: 3,
            borderRadius: "30px",
            px: 6,
            py: 1.5,
            fontSize: "20px",
            width:"80%"
          }}
        >
          Vote
        </Button>
        <Typography variant="body2" sx={{ mt: 1 }}>
          33,000 votes per candidate
        </Typography>
      </Box>
      {/* Leaderboard */}
      <Box sx={{ mt: 8 }}>
        {candidates.map((c) => (
          <Card
            key={c.rank}
            sx={{
              display: "flex",
              alignItems: "center",
              p: 2,
              mb: 2,
              bgcolor: "rgba(0, 128, 255, 0.3)",
              borderRadius: 3,
            }}
          >
            <Avatar src={c.img} sx={{ width: 60, height: 60, mr: 2 }} />
            {/* <Box sx={{ flexGrow: 12 ,display:"flex"}}> */}
              <Typography variant="h4" sx={{flexGrow:3}}>
                {c.rank}
              </Typography>
            
            <Typography variant="h4" sx={{flexGrow:3}}>
              {c.name}
              </Typography>
            <Typography variant="h4" sx={{ color: "#ddd",flexGrow:"2" }}>
                {c.wallet}
              </Typography>
            <Typography variant="h6" sx={{ mr: 3 }}>
              {c.votes.toLocaleString()}
            </Typography>
            {/* </Box> */}
            <Button
              variant="contained"
              sx={{ bgcolor: "#1976d2", "&:hover": { bgcolor: "#1565c0" } }}
            >
              More
            </Button>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default App;
