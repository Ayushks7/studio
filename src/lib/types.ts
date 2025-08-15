export interface Player {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  wins: number;
  losses: number;
  draws: number;
  department: string;
  class: string;
}

export interface Game {
  id: string;
  whitePlayer: Pick<Player, 'id' | 'name' | 'rating'>;
  blackPlayer: Pick<Player, 'id' | 'name' | 'rating'>;
  result: '1-0' | '0-1' | '1/2-1/2' | '*';
  date: string;
  opening: string;
}
