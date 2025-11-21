import { User } from './user';
import { Movie } from './movie';

export interface Room {
  code: string;
  status: 'open' | 'finished';
  movies: Movie[];
  guests: User[];
  host: User;
  winner?: Movie; // Optional field initially.
}
