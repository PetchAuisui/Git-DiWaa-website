import React from 'react'
import { Box, Container, Typography, Button, Grid, Card, CardContent, CardActions } from '@mui/material'
import { useIntl } from 'react-intl'
import { useNavigate } from 'react-router-dom'
import Page from '../../containers/Page/Page'
import GitHubIcon from '@mui/icons-material/GitHub'
import SchoolIcon from '@mui/icons-material/School'
import GroupIcon from '@mui/icons-material/Group'

const HomePage = () => {
  const intl = useIntl()
  const navigate = useNavigate()

  const stages = [
    {
      id: 1,
      title: 'ขั้นที่ 1: ปูพื้นฐาน Git',
      icon: <SchoolIcon sx={{ fontSize: 60, color: '#FFD700' }} />,
      description: 'เรียนรู้คำสั่ง Git พื้นฐาน เริ่มต้นจาก init, add, commit, push และอื่นๆ',
      details: [
        'git init, clone',
        'git add, commit',
        'git push, pull',
        'git status, log'
      ],
      difficulty: 'เริ่มต้น',
      color: '#FFD700'
    },
    {
      id: 2,
      title: 'ขั้นที่ 2: แก้ปัญหา Git',
      icon: <GitHubIcon sx={{ fontSize: 60, color: '#FFA500' }} />,
      description: 'นำคำสั่ง Git ไปแก้ปัญหาจริง เช่น conflict, branch, merge และ rebase',
      details: [
        'แก้ไข Merge Conflict',
        'Branch Management',
        'Git Reset & Revert',
        'Git Stash & Rebase'
      ],
      difficulty: 'กลาง',
      color: '#FFA500'
    },
    {
      id: 3,
      title: 'ขั้นที่ 3: Git Flow',
      icon: <GroupIcon sx={{ fontSize: 60, color: '#FF8C00' }} />,
      description: 'ทำงานร่วมกับทีม ใช้ Git Flow แบบมืออาชีพในโปรเจกต์จริง',
      details: [
        'Feature Branch',
        'Pull Request',
        'Code Review',
        'Release Management'
      ],
      difficulty: 'สูง',
      color: '#FF8C00'
    }
  ]

  return (
    <Page pageTitle={intl.formatMessage({ id: 'home' })}>
      {/* Hero Section */}
      <Box
        sx={{
          background: '#000000',
          color: 'white',
          py: 10,
          textAlign: 'center',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 35px,
                rgba(255, 215, 0, 0.03) 35px,
                rgba(255, 215, 0, 0.03) 70px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 35px,
                rgba(255, 215, 0, 0.03) 35px,
                rgba(255, 215, 0, 0.03) 70px
              )
            `,
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box
            component="img"
            src="/image/logo.png"
            alt="Git Di Waa Logo"
            sx={{ 
              height: 120,
              width: 'auto',
              mb: 3,
              filter: 'drop-shadow(0 4px 12px rgba(255, 215, 0, 0.5))'
            }}
          />
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            fontWeight="bold"
            sx={{ 
              color: '#FFD700',
              textShadow: '0 0 20px rgba(255, 215, 0, 0.5), 0 0 40px rgba(255, 215, 0, 0.3)'
            }}
          >
            Git Di Waa
          </Typography>
          <Typography variant="h5" paragraph sx={{ mb: 4, color: 'rgba(255,255,255,0.9)' }}>
            เรียนรู้ Git แบบสนุก ผ่านเกมที่ออกแบบมาเป็นพิเศษ
          </Typography>
          <Typography variant="h6" paragraph sx={{ mb: 4, color: 'rgba(255,255,255,0.7)' }}>
            จากพื้นฐานสู่มืออาชีพ ใน 3 ขั้นตอน
          </Typography>
          <Button 
            variant="contained" 
            size="large"
            sx={{ 
              bgcolor: '#FFD700', 
              color: '#000000',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              boxShadow: '0 4px 20px rgba(255, 215, 0, 0.5)',
              '&:hover': { 
                bgcolor: '#FFC700',
                boxShadow: '0 6px 30px rgba(255, 215, 0, 0.7)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease'
            }}
            onClick={() => navigate('/game')}
          >
            เริ่มเล่นเลย
          </Button>
        </Container>
      </Box>

      {/* Game Stages Section */}
      <Box sx={{ bgcolor: '#0a0a0a', py: 8 }}>
        <Container>
          <Typography 
            variant="h3" 
            align="center" 
            gutterBottom 
            fontWeight="bold"
            sx={{ color: '#FFD700' }}
          >
            3 ขั้นตอนการเรียนรู้
          </Typography>
          <Typography 
            variant="subtitle1" 
            align="center" 
            sx={{ color: 'rgba(255,255,255,0.6)', mb: 6 }}
          >
            เรียนรู้แบบก้าวหน้า ตั้งแต่เริ่มต้นจนเป็นมืออาชีพ
          </Typography>

          <Grid container spacing={4}>
            {stages.map((stage) => (
              <Grid item xs={12} md={4} key={stage.id}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    bgcolor: '#1a1a1a',
                    border: '1px solid rgba(255, 215, 0, 0.1)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 8px 30px ${stage.color}60`,
                      border: `1px solid ${stage.color}40`,
                    },
                    borderTop: `3px solid ${stage.color}`,
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                    <Box sx={{ mb: 2 }}>
                      {stage.icon}
                    </Box>
                    
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        bgcolor: stage.color, 
                        color: '#000000',
                        px: 2,
                        py: 0.5,
                        borderRadius: 2,
                        display: 'inline-block',
                        mb: 2,
                        fontWeight: 'bold'
                      }}
                    >
                      {stage.difficulty}
                    </Typography>

                    <Typography 
                      variant="h5" 
                      gutterBottom 
                      fontWeight="bold" 
                      sx={{ color: '#FFFFFF' }}
                    >
                      {stage.title}
                    </Typography>
                    
                    <Typography 
                      variant="body2" 
                      paragraph
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    >
                      {stage.description}
                    </Typography>

                    <Box sx={{ mt: 3, textAlign: 'left' }}>
                      <Typography 
                        variant="subtitle2" 
                        gutterBottom 
                        fontWeight="bold" 
                        sx={{ color: '#FFD700' }}
                      >
                        เนื้อหาที่จะได้เรียน:
                      </Typography>
                      {stage.details.map((detail, index) => (
                        <Typography 
                          key={index} 
                          variant="body2" 
                          sx={{ 
                            mb: 0.5, 
                            display: 'flex', 
                            alignItems: 'center',
                            color: 'rgba(255,255,255,0.8)'
                          }}
                        >
                          <Box 
                            component="span" 
                            sx={{ 
                              width: 6, 
                              height: 6, 
                              bgcolor: stage.color, 
                              borderRadius: '50%',
                              mr: 1,
                              display: 'inline-block',
                              boxShadow: `0 0 8px ${stage.color}`
                            }} 
                          />
                          {detail}
                        </Typography>
                      ))}
                    </Box>
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button 
                      fullWidth 
                      variant="outlined"
                      sx={{ 
                        borderColor: stage.color,
                        color: stage.color,
                        fontWeight: 'bold',
                        '&:hover': {
                          borderColor: stage.color,
                          bgcolor: `${stage.color}20`,
                          boxShadow: `0 0 20px ${stage.color}40`
                        }
                      }}
                      onClick={() => navigate(`/game/stage${stage.id}`)}
                    >
                      เริ่มช่วงที่ {stage.id}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ bgcolor: '#000000', py: 8, borderTop: '1px solid rgba(255, 215, 0, 0.1)' }}>
        <Container>
          <Typography 
            variant="h4" 
            align="center" 
            gutterBottom 
            fontWeight="bold"
            sx={{ color: '#FFD700' }}
          >
            ทำไมต้องเรียน Git กับเรา?
          </Typography>
          
          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid item xs={12} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#FFD700', mb: 2 }} fontWeight="bold">
                  🎮
                </Typography>
                <Typography variant="h6" gutterBottom sx={{ color: '#FFFFFF' }}>
                  เรียนรู้แบบเกม
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  สนุกไปกับการเรียนรู้
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#FFD700', mb: 2 }} fontWeight="bold">
                  📊
                </Typography>
                <Typography variant="h6" gutterBottom sx={{ color: '#FFFFFF' }}>
                  ติดตามความก้าวหน้า
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  ดูพัฒนาการของคุณ
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#FFD700', mb: 2 }} fontWeight="bold">
                  💡
                </Typography>
                <Typography variant="h6" gutterBottom sx={{ color: '#FFFFFF' }}>
                  เนื้อหาครบถ้วน
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  จากพื้นฐานสู่ขั้นสูง
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#FFD700', mb: 2 }} fontWeight="bold">
                  🏆
                </Typography>
                <Typography variant="h6" gutterBottom sx={{ color: '#FFFFFF' }}>
                  ระบบรางวัล
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  สะสม Achievement
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8, bgcolor: '#0a0a0a', borderTop: '1px solid rgba(255, 215, 0, 0.1)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography 
            variant="h4" 
            gutterBottom 
            fontWeight="bold" 
            sx={{ color: '#FFD700' }}
          >
            พร้อมเริ่มต้นการผจญภัยแล้วหรือยัง?
          </Typography>
          <Typography 
            variant="body1" 
            paragraph 
            sx={{ mb: 4, color: 'rgba(255,255,255,0.7)' }}
          >
            สมัครสมาชิกวันนี้และเริ่มเรียนรู้ Git แบบสนุกๆ ไปกับเรา
          </Typography>
          <Box>
            <Button 
              variant="outlined" 
              size="large"
              sx={{ 
                px: 4,
                borderColor: '#FFD700',
                color: '#FFD700',
                fontWeight: 'bold',
                '&:hover': { 
                  borderColor: '#FFC700',
                  bgcolor: 'rgba(255, 215, 0, 0.1)',
                  boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)'
                }
              }}
              onClick={() => navigate('/about')}
            >
              เกี่ยวกับเรา
            </Button>
          </Box>
        </Container>
      </Box>
    </Page>
  )
}

export default HomePage