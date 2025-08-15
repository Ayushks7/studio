import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-opponent.ts';
import '@/ai/flows/analyze-game.ts';
import '@/ai/flows/analyze-puzzle.ts';
import '@/ai/flows/make-best-move.ts';
