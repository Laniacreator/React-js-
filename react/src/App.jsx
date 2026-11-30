import React from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Card,
  CardContent,
  Stack
} from "@mui/material";

import CodeIcon from "@mui/icons-material/Code";
import WebIcon from "@mui/icons-material/Web";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import BrushIcon from "@mui/icons-material/Brush";

function App() {
  const services = [
    {
      title: "Web Development",
      description: "We create modern and responsive websites for your business.",
      icon: <WebIcon sx={{ fontSize: 45, color: "#1976d2" }} />
    },
    {
      title: "Mobile Development",
      description: "We build user-friendly mobile applications for Android and iOS.",
      icon: <PhoneAndroidIcon sx={{ fontSize: 45, color: "#1976d2" }} />
    },
    {
      title: "UI/UX Design",
      description: "We design beautiful and intuitive user interfaces.",
      icon: <BrushIcon sx={{ fontSize: 45, color: "#1976d2" }} />
    }
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fa" }}>

      {/* Navbar */}
      <AppBar position="static" sx={{ bgcolor: "#172554" }}>
        <Toolbar>
          <CodeIcon sx={{ mr: 1, fontSize: 32 }} />

          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            LanTech
          </Typography>

          <Stack direction="row" spacing={2}>
            <Button color="inherit" href="#home">Home</Button>
            <Button color="inherit" href="#services">Services</Button>
            <Button color="inherit" href="#contact">Contact</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Hero */}
      <Box
        id="home"
        sx={{
          bgcolor: "#e3f2fd",
          py: { xs: 8, md: 12 },
          textAlign: "center"
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontWeight: "bold",
              color: "#172554",
              mb: 3,
              fontSize: { xs: "2.5rem", md: "3.5rem" }
            }}
          >
            Build Your Digital Future
          </Typography>

          <Typography variant="h6" sx={{ color: "#555", mb: 4, lineHeight: 1.7 }}>
            Welcome to LanTech! We help businesses grow through innovative
            technology, modern web development and creative digital solutions.
          </Typography>

          <Button variant="contained" size="large" href="#services">
            Explore Our Services
          </Button>
        </Container>
      </Box>

      {/* Services */}
      <Container id="services" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          textAlign="center"
          fontWeight="bold"
          color="#172554"
          sx={{ mb: 2 }}
        >
          Our Services
        </Typography>

        <Typography textAlign="center" color="text.secondary" sx={{ mb: 5 }}>
          Discover what we can do for your business.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)"
            },
            gap: 4
          }}
        >
          {services.map((service, index) => (
            <Card
              key={index}
              sx={{
                textAlign: "center",
                p: 3,
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 6
                }
              }}
            >
              <CardContent>
                {service.icon}

                <Typography variant="h5" fontWeight="bold" sx={{ my: 2 }}>
                  {service.title}
                </Typography>

                <Typography color="text.secondary">
                  {service.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>

      {/* Footer */}
      <Box
        id="contact"
        component="footer"
        sx={{
          bgcolor: "#172554",
          color: "white",
          textAlign: "center",
          py: 4
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          LanTech
        </Typography>

        <Typography sx={{ mt: 1 }}>
          © 2026 LanTech. All rights reserved.
        </Typography>

        <Typography variant="body2" sx={{ mt: 1, color: "#bbdefb" }}>
          Contact us: contact@lantech.com
        </Typography>
      </Box>

    </Box>
  );
}

export default App;
