import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";

const menuItems = [
  { text: "Claim", href: "/dashboard/claim" },
  { text: "Voting", href: "/dashboard/voting" },
  { text: "Missions", href: "/dashboard/missions" },
  { text: "Information", href: "/dashboard/info" },
  { text: "Proposals", href: "/dashboard/proposals" },
  { text: "Contributions", href: "/dashboard/contributions" },
  { text: "Telegram", href: "https://t.me/yourchannel" },
  { text: "Discord", href: "https://discord.gg/yourserver" },
  { text: "Logout", href: "/logout" },
];

const SideNav: React.FC = () => {
  return (
    <Drawer
      variant="permanent"

      sx={{
        width: "236px",
        "& .MuiDrawer-paper": {
          width: 220,
          bgcolor: "#0c0c0c",
          color: "#fff",
          borderRight: "1px solid #222",
          padding: "8px",
          display: "flex",
        },
      }}
    
    >
      <List sx={{ mt: "100px" }}>
        {menuItems.map((item, index) => {
          const isSpecial = item.text === "Telegram" || item.text === "Logout";

          return (
            <ListItemButton
              key={item.text}
              selected={index === 1}
              component="a"

              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              sx={{
                mb: 1,
                justifyContent: "center",
                textAlign: "center",
                "& .MuiListItemText-root": {
                  textAlign: "center",
                },
                ...(!isSpecial && {
                  borderRadius: "30px",
                  border: "1px solid #444",
                  "&.Mui-selected": {
                    borderColor: "#00bcd4",
                    backgroundColor: "rgba(0,188,212,0.1)",
                  },
                  "&:hover": {
                    borderColor: "#00bcd4",
                    backgroundColor: "rgba(0,188,212,0.08)",
                  },
                }),
              }}
            >
              {/* icons */}
              {item.text === "Telegram" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/telegram.png"
                    alt="telegram"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Logout" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/logout.png"
                    alt="logout"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Voting" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/voting.png"
                    alt="voting"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Missions" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/missions.png"
                    alt="missions"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Contributions" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/contribution.png"
                    alt="contributions"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Claim" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/claim.png"
                    alt="claim"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Information" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/information.png"
                    alt="information"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Proposals" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/proposals.png"
                    alt="proposals"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}
              {item.text === "Discord" && (
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                  <img
                    src="/discord.png"
                    alt="discord"
                    style={{ width: 20, height: 20, filter: "brightness(0) invert(1)" }}
                  />
                </ListItemIcon>
              )}

              <ListItemText primary={item.text} />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
};

export default SideNav;
