
'use server';

import { suggestOpponent as suggestOpponentFlow, type SuggestOpponentInput } from '@/ai/flows/suggest-opponent';
import { analyzeGame as analyzeGameFlow, type AnalyzeGameInput } from '@/ai/flows/analyze-game';
import { analyzePuzzle as analyzePuzzleFlow, type AnalyzePuzzleInput } from '@/ai/flows/analyze-puzzle';
import { makeBestMove as makeBestMoveFlow, type MakeBestMoveInput } from '@/ai/flows/make-best-move';
import { z } from 'zod';

const SuggestOpponentInputSchema = z.object({
  skillLevel: z.string(),
  activity: z.string(),
  mutualConnections: z.string(),
});

const AnalyzeGameInputSchema = z.object({
  pgn: z.string(),
  userId: z.string(),
});

const AnalyzePuzzleInputSchema = z.object({
    pgn: z.string(),
    startingFen: z.string(),
    solution: z.string(),
});

const MakeBestMoveInputSchema = z.object({
    fen: z.string(),
});


export async function suggestOpponent(input: SuggestOpponentInput) {
    const validatedInput = SuggestOpponentInputSchema.parse(input);
    return await suggestOpponentFlow(validatedInput);
}

export async function analyzeGame(input: AnalyzeGameInput) {
    const validatedInput = AnalyzeGameInputSchema.parse(input);
    return await analyzeGameFlow(validatedInput);
}

export async function analyzePuzzle(input: AnalyzePuzzleInput) {
    const validatedInput = AnalyzePuzzleInputSchema.parse(input);
    return await analyzePuzzleFlow(validatedInput);
}

export async function makeBestMove(input: MakeBestMoveInput) {
    const validatedInput = MakeBestMoveInputSchema.parse(input);
    return await makeBestMoveFlow(validatedInput);
}
