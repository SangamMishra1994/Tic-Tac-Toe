import { useState, useCallback } from 'react';
import type { Player, GameState, PlayerNames } from '../types';

const INITIAL_BOARD = Array(9).fill(null);

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export const useTicTacToe = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: INITIAL_BOARD,
    isXNext: true,
    winner: null,
    winningLine: null,
    scores: { X: 0, O: 0 },
    playerNames: { X: 'Player 1', O: 'Player 2' },
    gameStarted: false
  });

  const calculateWinner = (board: Player[]): { winner: Player; line: number[] | null } => {
    for (const line of WINNING_LINES) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line };
      }
    }
    return { winner: null, line: null };
  };

  const handleSquareClick = useCallback((index: number) => {
    setGameState(prev => {
      if (prev.board[index] || prev.winner) return prev;

      const newBoard = [...prev.board];
      newBoard[index] = prev.isXNext ? 'X' : 'O';
      
      const { winner, line } = calculateWinner(newBoard);

      let newScores = { ...prev.scores };
      if (winner) {
        newScores[winner as 'X' | 'O'] += 1;
      }

      return {
        ...prev,
        board: newBoard,
        isXNext: !prev.isXNext,
        winner: winner,
        winningLine: line,
        scores: newScores
      };
    });
  }, []);

  const startGame = useCallback((names: PlayerNames) => {
    setGameState(prev => ({
      ...prev,
      playerNames: names,
      gameStarted: true,
      board: INITIAL_BOARD,
      isXNext: true,
      winner: null,
      winningLine: null
    }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      board: INITIAL_BOARD,
      isXNext: true,
      winner: null,
      winningLine: null,
    }));
  }, []);

  const resetScores = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      scores: { X: 0, O: 0 }
    }));
  }, []);

  return {
    ...gameState,
    handleSquareClick,
    startGame,
    resetGame,
    resetScores,
    isDraw: !gameState.winner && gameState.board.every(sq => sq !== null)
  };
};
