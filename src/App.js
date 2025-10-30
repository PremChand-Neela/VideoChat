import React from "react";
import { AppBar, Toolbar, Typography, Container, Box } from "@mui/material";

import Notifications from "./components/Notifications";
import Options from "./components/Options";
import VideoPlayer from "./components/VideoPlayer";

const App = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
      }}
    >
      <AppBar
        position="static"
        color="primary"
        sx={{ borderRadius: 2, margin: "24px", maxWidth: 800 }}
      >
        <Toolbar>
          <Typography
            variant="h5"
            component="div"
            sx={{ flexGrow: 1, textAlign: "center" }}
          >
            Video Chat
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 2 }}>
        <VideoPlayer />
        <Options>
          <Notifications />
        </Options>
      </Container>
    </Box>
  );
};

export default App;
