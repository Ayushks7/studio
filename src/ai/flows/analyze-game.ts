'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing chess games using an AI-based chess tutor.
 *
 * - analyzeGame - A function that analyzes a chess game and suggests improvements.
 * - AnalyzeGameInput - The input type for the analyzeGame function.
 * - AnalyzeGameOutput - The return type for the analyzeGame function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeGameInputSchema = z.object({
  pgn: z.string().describe('The chess game in PGN format.'),
  userId: z.string().describe('The ID of the user who played the game.'),
});
export type AnalyzeGameInput = z.infer<typeof AnalyzeGameInputSchema>;

const AnalyzeGameOutputSchema = z.object({
  analysis: z.string().describe('The AI analysis of the game, including areas for improvement and suggested strategies.'),
});
export type AnalyzeGameOutput = z.infer<typeof AnalyzeGameOutputSchema>;

export async function analyzeGame(input: AnalyzeGameInput): Promise<AnalyzeGameOutput> {
  return analyzeGameFlow(input);
}

const analyzeGamePrompt = ai.definePrompt({
  name: 'analyzeGamePrompt',
  input: {schema: AnalyzeGameInputSchema},
  output: {schema: AnalyzeGameOutputSchema},
  prompt: `You are an expert chess tutor. Analyze the following chess game provided in PGN format and provide personalized feedback to the user, identified by their user ID. Identify areas for improvement and suggest new strategies.

PGN: {{{pgn}}}
User ID: {{{userId}}}`,
});

const analyzeGameFlow = ai.defineFlow(
  {
    name: 'analyzeGameFlow',
    inputSchema: AnalyzeGameInputSchema,
    outputSchema: AnalyzeGameOutputSchema,
  },
  async input => {
    const {output} = await analyzeGamePrompt(input);
    return output!;
  }
);
