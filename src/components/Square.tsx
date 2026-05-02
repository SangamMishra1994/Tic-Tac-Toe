import React from 'react';
import { Button, Zoom, Box } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import type { Player } from '../types';

interface SquareProps {
  value: Player;
  onClick: () => void;
  isWinningSquare: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare }) => {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      disabled={!!value}
      sx={{
        width: '100%',
        pt: '100%',
        position: 'relative',
        bgcolor: '#1F3641',
        boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.3)',
        borderRadius: 4,
        '&:hover': {
          bgcolor: '#1F3641',
          opacity: 0.8,
        },
        '&.Mui-disabled': {
          bgcolor: isWinningSquare ? (value === 'X' ? 'primary.main' : 'secondary.main') : '#1F3641',
          color: isWinningSquare ? '#1A2A33' : 'inherit',
        }
      }}
    >
      <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex' }}>
        <Zoom in={!!value}>
          <Box>
            {value === 'X' && (
              <CloseIcon 
                sx={{ 
                  fontSize: '4rem', 
                  color: isWinningSquare ? '#1A2A33' : 'primary.main',
                  stroke: 'currentColor',
                  strokeWidth: 2
                }} 
              />
            )}
            {value === 'O' && (
              <RadioButtonUncheckedIcon 
                sx={{ 
                  fontSize: '3.5rem', 
                  color: isWinningSquare ? '#1A2A33' : 'secondary.main',
                  stroke: 'currentColor',
                  strokeWidth: 2
                }} 
              />
            )}
          </Box>
        </Zoom>
      </Box>
    </Button>
  );
};

export default Square;
