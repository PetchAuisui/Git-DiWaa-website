import React, { useState } from 'react'
import { 
  Box, 
  Container, 
  Typography, 
  TextField, 
  Button, 
  Link as MuiLink, 
  useTheme, 
  Paper,
  Grid,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress
} from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useIntl } from 'react-intl'
import { useAuth } from '../../providers/Auth'
import { useMenu } from '../../providers/Menu'
import Page from '../../containers/Page/Page'

const SignIn = ({ redirectTo = '/' }) => {
  const intl = useIntl()
  const theme = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  
  // State สำหรับจัดการ Logic
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { toggleThis } = useMenu()
  const { setAuth } = useAuth()

  // ฟังก์ชันจำลองการยิง API
  const mockLoginApi = (user, pass) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // *** กำหนดรหัสผ่านจริงตรงนี้ ***
        if (user === 'admin' && pass === '160948') {
          resolve({ 
            displayName: 'Admin User', 
            email: user,
            role: 'admin'
          })
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 1500) // หน่วงเวลา 1.5 วินาที
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('') // เคลียร์ Error เก่า
    setLoading(true) // เริ่มหมุน

    try {
      // เรียกใช้ฟังก์ชันล็อกอิน
      const userData = await mockLoginApi(username, password)
      
      // ถ้าผ่าน
      authenticate(userData)
    } catch (err) {
      // ถ้าไม่ผ่าน
      setError('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง')
      setLoading(false) // หยุดหมุน
    }
  }

  const authenticate = (user) => {
    setAuth({ isAuthenticated: true, ...user })
    toggleThis('isAuthMenuOpen', false)

    let from = new URLSearchParams(location.search).get('from')
    if (from) {
      navigate(from, { replace: true })
    } else {
      navigate(redirectTo, { replace: true })
    }
  }

  return (
    <Page pageTitle={intl.formatMessage({ id: 'sign_in' })}>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(180deg, #0f0f0f, #000)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '400px',
            background: 'radial-gradient(circle at 50% 0%, rgba(255, 215, 0, 0.15), transparent 50%)',
            pointerEvents: 'none',
          },
        }}
      >
        <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 1 }}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              bgcolor: 'rgba(20, 20, 20, 0.95)',
              borderRadius: 4,
              border: '1px solid rgba(255, 215, 0, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(10px)',
              animation: 'fadeInUp 0.6s ease-out',
              '@keyframes fadeInUp': {
                from: {
                  opacity: 0,
                  transform: 'translateY(30px)',
                },
                to: {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
            }}
          >
            {/* Logo */}
            <Box
              component="img"
              src="/image/icon.png"
              alt="Git Di Waa Logo"
              sx={{ 
                height: 80, 
                mb: 2, 
                filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.3))',
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'scale(1.05)' }
              }}
            />

            {/* Title */}
            <Typography 
              variant="h4" 
              component="h1" 
              gutterBottom 
              fontWeight="bold"
              align="center"
              sx={{ 
                color: '#FFD700',
                textShadow: '0 0 15px rgba(255, 215, 0, 0.3)' 
              }}
            >
              เข้าสู่ระบบ
            </Typography>

            {/* Subtitle */}
            <Typography 
              variant="body2" 
              align="center"
              sx={{ color: 'rgba(255,255,255,0.5)', mb: 4 }}
            >
              เข้าสู่ระบบเพื่อเริ่มการผจญภัยใน Git Di Waa
            </Typography>

            {/* Error Alert */}
            {error && (
              <Alert 
                severity="error" 
                variant="filled"
                sx={{ 
                  width: '100%', 
                  mb: 2, 
                  bgcolor: 'rgba(211, 47, 47, 0.9)',
                  color: '#fff',
                  border: '1px solid #ff5252'
                }}
              >
                {error}
              </Alert>
            )}

            {/* Form */}
            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: '100%' }}>
              {/* Username Field */}
              <TextField
                margin="normal"
                required
                fullWidth
                id="username"
                label="ชื่อผู้ใช้"
                name="username"
                autoComplete="username"
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    '& fieldset': { borderColor: 'rgba(255, 215, 0, 0.2)' },
                    '&:hover fieldset': { borderColor: 'rgba(255, 215, 0, 0.5)' },
                    '&.Mui-focused fieldset': { borderColor: '#FFD700' },
                    '&.Mui-disabled': { 
                      color: 'rgba(255,255,255,0.3)',
                      '& fieldset': { borderColor: 'rgba(255, 215, 0, 0.1)' }
                    }
                  },
                  mb: 2
                }}
              />

              {/* Password Field */}
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="รหัสผ่าน"
                type={showPassword ? 'text' : 'password'}
                id="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        disabled={loading}
                        sx={{ 
                          color: 'rgba(255,255,255,0.5)',
                          '&:hover': { color: '#FFD700' }
                        }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    '& fieldset': { borderColor: 'rgba(255, 215, 0, 0.2)' },
                    '&:hover fieldset': { borderColor: 'rgba(255, 215, 0, 0.5)' },
                    '&.Mui-focused fieldset': { borderColor: '#FFD700' },
                    '&.Mui-disabled': { 
                      color: 'rgba(255,255,255,0.3)',
                      '& fieldset': { borderColor: 'rgba(255, 215, 0, 0.1)' }
                    }
                  },
                }}
              />
              
              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  mt: 4,
                  mb: 3,
                  py: 1.5,
                  bgcolor: '#FFD700',
                  color: '#000',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)',
                  '&:hover': {
                    bgcolor: '#FFC700',
                    boxShadow: '0 6px 20px rgba(255, 215, 0, 0.5)',
                    transform: 'translateY(-2px)'
                  },
                  '&:disabled': {
                    bgcolor: 'rgba(255, 215, 0, 0.3)',
                    color: 'rgba(255,255,255,0.3)'
                  },
                  transition: 'all 0.3s ease',
                  position: 'relative'
                }}
              >
                {loading ? (
                  <CircularProgress size={24} sx={{ color: '#000' }} />
                ) : (
                  'เข้าสู่ระบบ'
                )}
              </Button>

              {/* Links */}
              <Grid container justifyContent="space-between" alignItems="center">
                <Grid item>
                  <MuiLink 
                    component={Link} 
                    to="/password_reset" 
                    variant="body2" 
                    sx={{ 
                      color: 'rgba(255,255,255,0.6)', 
                      textDecoration: 'none', 
                      transition: 'color 0.2s',
                      '&:hover': { color: '#FFD700' } 
                    }}
                  >
                    ลืมรหัสผ่าน?
                  </MuiLink>
                </Grid>
                <Grid item>
                  <MuiLink 
                    component={Link} 
                    to="/signup" 
                    variant="body2" 
                    sx={{ 
                      color: '#FFD700', 
                      textDecoration: 'none', 
                      fontWeight: 'bold',
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        width: '0%',
                        height: '1px',
                        bottom: -2,
                        left: 0,
                        backgroundColor: '#FFD700',
                        transition: 'width 0.3s'
                      },
                      '&:hover::after': {
                        width: '100%'
                      }
                    }}
                  >
                    สมัครสมาชิก
                  </MuiLink>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Page>
  )
}

export default SignIn