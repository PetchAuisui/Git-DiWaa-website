import React from 'react';
import { Typography, Button, Box, Container, Paper, Chip, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import { keyframes } from '@emotion/react';
// Import Icons
import TerminalIcon from '@mui/icons-material/Terminal';
import CodeIcon from '@mui/icons-material/Code';
import CommitIcon from '@mui/icons-material/Commit';

// Animation: ให้ Terminal ลอยขึ้นลงช้าๆ
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
`;

// Animation: ไฟกระพริบ Cursor
const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

const LandingPage = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        backgroundColor: '#0a0a0a',
        overflow: 'hidden',
        // Background Grid
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }}
    >
      {/* --- 1. DECORATION: Fake Terminal Window (MUI Paper) --- */}
      {/* หน้าต่าง Terminal จำลอง ลอยอยู่ด้านหลัง title */}
      <Paper
        elevation={10}
        sx={{
          position: 'absolute',
          top: '15%',
          zIndex: 0, // ให้อยู่หลังสุด
          width: '300px',
          padding: 2,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          border: '1px solid #333',
          borderRadius: '8px',
          animation: `${float} 6s ease-in-out infinite`,
          display: { xs: 'none', md: 'block' }, // ซ่อนในมือถือ
          transform: 'rotate(-5deg)', // เอียงนิดๆ ให้ดูอาร์ต
          left: '10%', // วางไว้ด้านซ้าย
        }}
      >
        {/* Terminal Header (จุด 3 สี) */}
        <Stack direction="row" spacing={1} mb={2}>
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#ff5f56' }} />
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#ffbd2e' }} />
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#27c93f' }} />
        </Stack>
        {/* Terminal Code */}
        <Typography variant="body2" sx={{ fontFamily: 'monospace', color: '#00ff00' }}>
          $ git init <br/>
          Initialized empty Git repository... <br/>
          $ git add . <br/>
          $ git commit -m "Start Game"<Box component="span" sx={{ animation: `${blink} 1s infinite` }}>_</Box>
        </Typography>
      </Paper>

      {/* --- 2. MAIN CONTENT --- */}
      <Box sx={{ zIndex: 1, textAlign: 'center', position: 'relative' }}>
        
        {/* Chips: ป้าย Tag เท่ๆ (MUI Stack + Chip) */}
        <Stack direction="row" spacing={1} justifyContent="center" mb={2}>
            <Chip 
                icon={<CodeIcon style={{ color: '#ffff00' }} />} 
                label="v1.0.0" 
                variant="outlined" 
                sx={{ 
                    borderColor: 'rgba(255,255,0,0.3)', 
                    color: '#ffff00',
                    fontFamily: 'monospace' 
                }} 
            />
            <Chip 
                icon={<CommitIcon style={{ color: '#00ff00' }} />} 
                label="Learning Game" 
                variant="outlined" 
                sx={{ 
                    borderColor: 'rgba(0,255,0,0.3)', 
                    color: '#00ff00',
                    fontFamily: 'monospace' 
                }} 
            />
        </Stack>

        <Typography
          variant="h2"
          component="h1"
          sx={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: 3,
            background: 'linear-gradient(45deg, #ffff00 30%, #ff00ff 90%)',
            backgroundClip: 'text',
            textFillColor: 'transparent',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 15px rgba(255, 255, 0, 0.5))',
          }}
        >
          git di waa
        </Typography>

        <Container maxWidth="sm">
          <Box
            sx={{
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              padding: '30px',
              marginBottom: 5,
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Kanit', sans-serif",
                fontWeight: 300,
                color: '#e0e0e0',
                lineHeight: 1.8,
              }}
            >
              Level Up Your Git Skills <br />
              <Box component="span" sx={{ color: '#ffff00', fontWeight: 500 }}>
                เปลี่ยนเรื่อง Git ที่ซับซ้อน
              </Box>{' '}
              ให้กลายเป็นเกม
            </Typography>
          </Box>
        </Container>

        <Button
          component={Link}
          to="/home"
          variant="contained" // เปลี่ยนเป็น contained ให้ปุ่มทึบ
          startIcon={<TerminalIcon />} // ใส่ไอคอนหน้าปุ่ม
          size="large"
          sx={{
            backgroundColor: '#ffff00',
            color: '#000',
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 'bold',
            padding: '14px 48px',
            fontSize: '1.2rem',
            borderRadius: '50px',
            boxShadow: '0 0 20px rgba(255, 255, 0, 0.5)',
            '&:hover': {
              backgroundColor: '#fff',
              transform: 'scale(1.1)',
              boxShadow: '0 0 40px #ffff00',
            },
          }}
        >
          Start Game
        </Button>
      </Box>
    </Box>
  );
};

export default LandingPage;