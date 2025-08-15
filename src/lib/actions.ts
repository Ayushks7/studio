
'use server';

import { suggestOpponent as suggestOpponentFlow, type SuggestOpponentInput } from '@/ai/flows/suggest-opponent';
import { analyzeGame as analyzeGameFlow, type AnalyzeGameInput } from '@/ai/flows/analyze-game';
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


export async function suggestOpponent(input: SuggestOpponentInput) {
    const validatedInput = SuggestOpponentInputSchema.parse(input);
    return await suggestOpponentFlow(validatedInput);
}

export async function analyzeGame(input: AnalyzeGameInput) {
    const validatedInput = AnalyzeGameInputSchema.parse(input);
    return await analyzeGameFlow(validatedInput);
}
