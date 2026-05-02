import { useState } from 'react';
import { Container, Box, Typography, IconButton, Paper, TextField, Button, Dialog, DialogContent, Stack } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import CloseIcon from '@mui/icons-material/Close';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import { useTicTacToe } from './hooks/useTicTacToe';
import Board from './components/Board';
import Scoreboard from './components/Scoreboard';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { board, isXNext, winner, winningLine, scores, playerNames, gameStarted, handleSquareClick, startGame, resetGame, isDraw } = useTicTacToe();
  const [tempNames, setTempNames] = useState({ X: '', O: '' });

  const handleStart = () => {
    startGame({
      X: tempNames.X || 'Player 1',
      O: tempNames.O || 'Player 2'
    });
  };

  return (
    <Box className="animated-background">
      <div className="bg-shapes">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i} 
            className="shape" 
            style={{ 
              width: Math.random() * 100 + 50, 
              height: Math.random() * 100 + 50, 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100 + 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${Math.random() * 15 + 10}s`
            }} 
          />
        ))}
      </div>

      <Container maxWidth="sm" sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          {!gameStarted ? (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={{ width: '100%', maxWidth: 400 }}
            >
              <Paper sx={{ p: 4, textAlign: 'center', bgcolor: '#1F3641', borderRadius: 4, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4 }}>
                  <CloseIcon sx={{ color: 'primary.main', fontSize: '3rem', stroke: 'currentColor', strokeWidth: 2 }} />
                  <RadioButtonUncheckedIcon sx={{ color: 'secondary.main', fontSize: '3rem', stroke: 'currentColor', strokeWidth: 2 }} />
                </Box>
                <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 800, mb: 4 }}>PICK PLAYER NAMES</Typography>
                <Stack spacing={3}>
                  <TextField 
                    fullWidth 
                    label="PLAYER 1 (X)" 
                    variant="filled" 
                    value={tempNames.X}
                    onChange={(e) => setTempNames({ ...tempNames, X: e.target.value })}
                    sx={{ bgcolor: '#1A2A33', borderRadius: 2 }}
                  />
                  <TextField 
                    fullWidth 
                    label="PLAYER 2 (O)" 
                    variant="filled" 
                    value={tempNames.O}
                    onChange={(e) => setTempNames({ ...tempNames, O: e.target.value })}
                    sx={{ bgcolor: '#1A2A33', borderRadius: 2 }}
                  />
                  <Button 
                    variant="contained" 
                    color="secondary" 
                    size="large" 
                    fullWidth 
                    onClick={handleStart}
                    sx={{ py: 2, fontSize: '1.2rem' }}
                  >
                    START GAME
                  </Button>
                </Stack>
              </Paper>
            </motion.div>
          ) : (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ width: '100%', maxWidth: 400 }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <CloseIcon sx={{ color: 'primary.main', fontSize: '2rem', stroke: 'currentColor', strokeWidth: 2 }} />
                  <RadioButtonUncheckedIcon sx={{ color: 'secondary.main', fontSize: '2rem', stroke: 'currentColor', strokeWidth: 2 }} />
                </Box>

                <Paper elevation={0} sx={{ bgcolor: '#1F3641', px: 3, py: 1, borderRadius: 2, display: 'flex', alignItems: 'center', gap: 1, boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.2)' }}>
                  {isXNext ? (
                    <CloseIcon sx={{ color: 'text.primary', fontSize: '1.2rem' }} />
                  ) : (
                    <RadioButtonUncheckedIcon sx={{ color: 'text.primary', fontSize: '1.2rem' }} />
                  )}
                  <Typography variant="body1" sx={{ fontWeight: 700, color: 'text.primary' }}>TURN</Typography>
                </Paper>

                <IconButton onClick={resetGame} sx={{ bgcolor: 'text.primary', color: '#1A2A33', borderRadius: 2, '&:hover': { bgcolor: '#D9E8ED' }, boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.2)' }}>
                  <RefreshIcon />
                </IconButton>
              </Box>

              <Board squares={board} onClick={handleSquareClick} winningLine={winningLine} />

              <Box sx={{ mt: 3 }}>
                <Scoreboard scores={scores} isXNext={isXNext} playerNames={playerNames} />
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Result Modal */}
      <Dialog 
        open={!!winner || isDraw} 
        fullWidth 
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: { bgcolor: '#1F3641', backgroundImage: 'none', borderRadius: 0, py: 4 }
          }
        }}
      >
        <DialogContent sx={{ textAlign: 'center' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', mb: 2, letterSpacing: 2 }}>
            {winner ? (winner === 'X' ? `${playerNames.X.toUpperCase()} WINS!` : `${playerNames.O.toUpperCase()} WINS!`) : 'OH NO, IT\'S A DRAW'}
          </Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mb: 4 }}>
            {winner ? (
              <>
                <Box sx={{ textAlign: 'center' }}>
                  <motion.div animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                    <EmojiEventsIcon sx={{ color: winner === 'X' ? 'primary.main' : 'secondary.main', fontSize: '5rem' }} />
                  </motion.div>
                  <Typography variant="caption" sx={{ color: 'text.primary', display: 'block', fontWeight: 700 }}>WINNER</Typography>
                </Box>
                
                <Typography variant="h3" sx={{ fontWeight: 900, color: winner === 'X' ? 'primary.main' : 'secondary.main' }}>
                  TAKES THE ROUND
                </Typography>

                <Box sx={{ textAlign: 'center' }}>
                  <SentimentVeryDissatisfiedIcon sx={{ color: 'text.secondary', fontSize: '4rem' }} />
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 700 }}>
                    {winner === 'X' ? playerNames.O.toUpperCase() : playerNames.X.toUpperCase()} LOSE
                  </Typography>
                </Box>
              </>
            ) : (
              <Typography variant="h3" sx={{ fontWeight: 900, color: 'text.primary' }}>ROUND TIED</Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button 
              variant="contained" 
              onClick={() => window.location.reload()}
              sx={{ bgcolor: 'text.primary', color: '#1A2A33', px: 4, py: 1.5 }}
            >
              QUIT
            </Button>
            <Button 
              variant="contained" 
              color="secondary"
              onClick={resetGame}
              sx={{ px: 4, py: 1.5 }}
            >
              NEXT ROUND
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

export default App;
