import React from 'react'
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
} from '@mui/material'
import Page from '../../containers/Page/Page'
import { keyframes } from '@emotion/react'

// Icons
import TerminalIcon from '@mui/icons-material/Terminal'
import PsychologyIcon from '@mui/icons-material/Psychology'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

// Animation เบา ๆ
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`

const HowToPlay = () => {
  return (
    <Page pageTitle="How to Play">
      <Box
        sx={{
          minHeight: '100vh',
          py: 4, // 🔽 ลด padding บน–ล่าง
          backgroundColor: '#0a0a0a',
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      >
        <Container maxWidth="md">
          {/* Header */}
          <Typography
            variant="h3"
            align="center"
            sx={{
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 900,
              mb: 1, // 🔽 ลด margin
              background: 'linear-gradient(45deg, #ffff00, #ff00ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            HOW TO PLAY
          </Typography>

          <Typography
            align="center"
            sx={{ color: 'rgba(255,255,255,0.6)', mb: 4 }}
          >
            เรียนรู้ Git ผ่านเกมจำลองสถานการณ์
          </Typography>

          {/* Content Card */}
          <Paper
            sx={{
              p: { xs: 3, md: 4 }, // 🔽 ลด padding
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            }}
          >
            <Stack spacing={3}> {/* 🔽 ลด spacing */}
              {/* Step 1 */}
              <Stack direction="row" spacing={3} alignItems="flex-start">
                <PsychologyIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 32 }} />
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 'bold', mb: 0.5 }}>
                    รับภารกิจจากเกม
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                    อ่านสถานการณ์ที่เกมกำหนดให้ เพื่อเข้าใจปัญหาในโปรเจกต์
                  </Typography>
                </Box>
              </Stack>

              {/* Step 2 */}
              <Stack direction="row" spacing={3} alignItems="flex-start">
                <TerminalIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 32 }} />
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 'bold', mb: 0.5 }}>
                    ใช้คำสั่ง Git จริง
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                    พิมพ์คำสั่ง Git ผ่าน Terminal เช่น
                    <Box component="span" sx={{ fontFamily: 'monospace', color: '#fff' }}>
                      {' '}git add, git commit
                    </Box>
                  </Typography>
                </Box>
              </Stack>

              {/* Step 3 */}
              <Stack direction="row" spacing={3} alignItems="flex-start">
                <PlayCircleOutlineIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 32 }} />
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 'bold', mb: 0.5 }}>
                    ดูผลลัพธ์แบบ Visual
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                    แสดง Commit Graph และโครงสร้าง Branch
                  </Typography>
                </Box>
              </Stack>

              {/* Step 4 */}
              <Stack direction="row" spacing={3} alignItems="flex-start">
                <CheckCircleIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 32 }} />
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 'bold', mb: 0.5 }}>
                    ผ่านด่านและเลเวลอัป
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                    ปลดล็อกด่านใหม่และเพิ่มความท้าทาย
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Paper>

          {/* Floating Decoration */}
          <Paper
            sx={{
              mt: 3, // 🔽 ลดระยะ
              mx: 'auto',
              width: '260px',
              p: 2,
              backgroundColor: 'rgba(0,0,0,0.7)',
              border: '1px solid #333',
              borderRadius: '10px',
              animation: `${float} 6s ease-in-out infinite`,
              display: { xs: 'none', md: 'block' },
            }}
          >
            <Typography sx={{ fontFamily: 'monospace', color: '#00ff00', fontSize: 13 }}>
              $ git checkout mission-1 <br />
              $ git commit -m "Clear mission"
            </Typography>
          </Paper>
        </Container>
      </Box>
    </Page>
  )
}

export default HowToPlay