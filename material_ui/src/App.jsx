import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  Container,
  Box
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import "./App.css";

/* Pink Theme */
const pinkTheme = createTheme({
  palette: {
    primary: {
      main: "#e91e63"   // Pink
    },
    secondary: {
      main: "#f8bbd0"
    }
  }
});

function App() {
  return (
    <ThemeProvider theme={pinkTheme}>
      {/* AppBar */}
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Material UI Interface
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box className="main-container">
        <Container maxWidth="sm">
          <Card elevation={3} className="login-card">
            <CardContent>
              <Typography
                variant="h5"
                align="center"
                gutterBottom
                fontWeight="bold"
                color="primary"
              >
                Welcome Back
              </Typography>

              <Typography
                variant="body2"
                align="center"
                color="text.secondary"
                mb={3}
              >
                Please login to continue
              </Typography>

              <Box display="flex" flexDirection="column" gap={2}>
                <TextField label="Email Address" fullWidth />
                <TextField label="Password" type="password" fullWidth />

                <Button
                  variant="contained"
                  size="large"
                  color="primary"
                  sx={{ mt: 1 }}
                >
                  Login
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
