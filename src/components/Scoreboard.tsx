import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

interface ScoreboardProps {
  scores: { X: number; O: number };
  isXNext: boolean;
  playerNames: { X: string; O: string };
}

const Scoreboard: React.FC<ScoreboardProps> = ({ scores, playerNames }) => {
  return (
    <Box sx={{ display: 'flex', gap: 2, width: '100%', maxWidth: 400, mb: 3 }}>
      <Paper elevation={0} sx={{ flex: 1, p: 1, textAlign: 'center', bgcolor: 'primary.main', color: '#1A2A33', borderRadius: 2 }}>
        <Typography variant="caption" sx={{ fontWeight: 700 }}>{playerNames.X} (X)</Typography>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>{scores.X}</Typography>
      </Paper>
      <Paper elevation={0} sx={{ flex: 1, p: 1, textAlign: 'center', bgcolor: 'text.primary', color: '#1A2A33', borderRadius: 2 }}>
        <Typography variant="caption" sx={{ fontWeight: 700 }}>TIES</Typography>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>0</Typography>
      </Paper>
      <Paper elevation={0} sx={{ flex: 1, p: 1, textAlign: 'center', bgcolor: 'secondary.main', color: '#1A2A33', borderRadius: 2 }}>
        <Typography variant="caption" sx={{ fontWeight: 700 }}>{playerNames.O} (O)</Typography>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>{scores.O}</Typography>
      </Paper>
    </Box>
  );
};

export default Scoreboard;
