import React from "react";
import { Box, Typography, Grid, Card, CardContent, Avatar, useTheme, useMediaQuery } from "@mui/material";
import Page from "../../containers/Page/Page";

const members = [
  {
    name: "Fah",
    role: "Frontend Developer",
    image: "/image/Fah.jpg",
    description: "สร้าง UI/UX ที่สวยงามและใช้งานง่าย",
  },
  {
    name: "Petch",
    role: "Backend Developer",
    image: "/image/Petch.jpg",
    description: "พัฒนา API และจัดการฐานข้อมูล",
  },
  {
    name: "KungNang",
    role: "UX / UI Designer",
    image: "/image/Kungnung.jpg",
    description: "ออกแบบประสบการณ์ผู้ใช้ที่ยอดเยี่ยม",
  },
  {
    name: "Bew",
    role: "DevOps Engineer",
    image: "/image/Bew.JPG",
    description: "ดูแลระบบและการ deploy",
  },
];

export default function About() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Page pageTitle="About Git Di Waa">
      <Box
        sx={{
          width: "100%",
          minHeight: "100%",
          background: "linear-gradient(180deg, #0f0f0f, #000)",
          overflowX: "hidden",
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "400px",
            background:
              "radial-gradient(circle at 50% 0%, rgba(253, 216, 53, 0.2), transparent 50%)",
            pointerEvents: "none",
          },
        }}
      >
        <Box
          sx={{
            px: { xs: 2, sm: 3, md: 4, lg: 6 },
            maxWidth: "1400px",
            mx: "auto",
          }}
        >
          {/* Header Section */}
          <Box
            sx={{
              pt: { xs: 6, md: 10 },
              pb: { xs: 4, md: 6 },
              textAlign: "center",
            }}
          >
            <Typography
              variant={isMobile ? "h4" : "h3"}
              sx={{
                fontWeight: "bold",
                mb: 2,
                background: "linear-gradient(90deg, #ff7b00, #ffea00)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "fadeInUp 0.8s ease-out",
                "@keyframes fadeInUp": {
                  from: {
                    opacity: 0,
                    transform: "translateY(20px)",
                  },
                  to: {
                    opacity: 1,
                    transform: "translateY(0)",
                  },
                },
              }}
            >
              Development Team
            </Typography>

            <Typography
              variant={isMobile ? "body1" : "h6"}
              sx={{
                color: "#ccc",
                maxWidth: 700,
                mx: "auto",
                px: 2,
                lineHeight: 1.8,
                animation: "fadeInUp 0.8s ease-out 0.2s both",
              }}
            >
              ทีมผู้พัฒนา Git Di Waa พร้อมสร้างสรรค์ผลงานที่ดีที่สุด
            </Typography>

            {/* Decorative Line */}
            <Box
              sx={{
                width: { xs: 60, md: 80 },
                height: 4,
                background: "linear-gradient(90deg, #f6fd35, #ff8400)",
                mx: "auto",
                mt: 3,
                borderRadius: 2,
              }}
            />
          </Box>

          {/* Team Grid */}
          <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ pb: 8 }}>
            {members.map((m, index) => (
              <Grid item xs={12} sm={6} md={6} lg={3} key={m.name}>
                <Card
                  sx={{
                    height: "100%",
                    background: "rgba(20,20,20,0.95)",
                    borderRadius: { xs: 2, md: 3 },
                    textAlign: "center",
                    border: "1px solid rgba(255,255,255,0.05)",
                    boxShadow: "0 0 20px rgba(255,235,59,0.05)",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    position: "relative",
                    overflow: "hidden",
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      transition: "left 0.5s",
                    },
                    "&:hover": {
                      transform: "translateY(-8px)",
                      border: "1px solid rgba(253, 216, 53, 0.3)",
                      "&::before": {
                        left: "100%",
                      },
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: { xs: 3, md: 4 },
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    {/* Avatar with Gradient Ring */}
                    <Box
                      sx={{
                        position: "relative",
                        mb: 1,
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          inset: -4,
                          background:
                            "linear-gradient(135deg, #dffd35, #ff9d00)",
                          borderRadius: "50%",
                          opacity: 0.8,
                          animation: "pulse 2s ease-in-out infinite",
                          "@keyframes pulse": {
                            "0%, 100%": {
                              opacity: 0.8,
                              transform: "scale(1)",
                            },
                            "50%": {
                              opacity: 1,
                              transform: "scale(1.05)",
                            },
                          },
                        }}
                      />
                      <Avatar
                        src={m.image}
                        alt={m.name}
                        sx={{
                          width: { xs: 80, md: 100 },
                          height: { xs: 80, md: 100 },
                          border: "4px solid #0f0f0f",
                          position: "relative",
                        }}
                      />
                    </Box>

                    {/* Name */}
                    <Typography
                      variant={isMobile ? "h6" : "h5"}
                      sx={{
                        color: "#fff",
                        fontWeight: "bold",
                        letterSpacing: 0.5,
                      }}
                    >
                      {m.name}
                    </Typography>

                    {/* Role */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#fdd835",
                        fontWeight: 500,
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        fontSize: { xs: "0.75rem", md: "0.875rem" },
                      }}
                    >
                      {m.role}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#999",
                        lineHeight: 1.6,
                        fontSize: { xs: "0.813rem", md: "0.875rem" },
                        minHeight: { xs: "auto", md: 40 },
                      }}
                    >
                      {m.description}
                    </Typography>

                    {/* Social Links */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: 2,
                        mt: 1,
                      }}
                    >
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Footer Section */}
          <Box
            sx={{
              pb: 8,
              textAlign: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: "#666",
                fontStyle: "italic",
              }}
            >
              "Let's make using Git easier."
            </Typography>
          </Box>
        </Box>
      </Box>
    </Page>
  );
}