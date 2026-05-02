export type Player = 'X' | 'O' | null;

export interface PlayerNames {
  X: string;
  O: string;
}

export interface GameState {
  board: Player[];
  isXNext: boolean;
  winner: Player;
  winningLine: number[] | null;
  scores: {
    X: number;
    O: number;
  };
  playerNames: PlayerNames;
  gameStarted: boolean;
}
