
export interface Player {
  id: string;
  name: string;
  avatarUrl: string;
  ratingPvP: number;
  ratingPvC: number;
  wins: number;
  losses: number;
  draws: number;
  department: string;
  year: string; // Changed from class to year to match onboarding
  friends?: Player[];
}

export interface Game {
  id: string;
  whitePlayer: Pick<Player, 'id' | 'name' | 'ratingPvP' | 'ratingPvC'>;
  blackPlayer: Pick<Player, 'id' | 'name' | 'ratingPvP' | 'ratingPvC'>;
  result: '1-0' | '0-1' | '1/2-1/2' | '*'; // 1-0 White wins, 0-1 Black wins, 1/2-1/2 Draw
  type: 'human' | 'computer';
  date: string;
  pgn: string;
}
