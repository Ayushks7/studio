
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
  analysis: z.string().describe('A detailed, move-by-move analysis of the chess game. For each key move, provide an evaluation, identify any mistakes (blunders, inaccuracies), and suggest better alternatives. Conclude with a summary of the user\'s performance, highlighting strengths, weaknesses, and areas for improvement.'),
});
export type AnalyzeGameOutput = z.infer<typeof AnalyzeGameOutputSchema>;

export async function analyzeGame(input: AnalyzeGameInput): Promise<AnalyzeGameOutput> {
  return analyzeGameFlow(input);
}

const analyzeGamePrompt = ai.definePrompt({
  name: 'analyzeGamePrompt',
  input: {schema: AnalyzeGameInputSchema},
  output: {schema: AnalyzeGameOutputSchema},
  prompt: `You are an expert chess grandmaster and tutor. Your task is to provide a comprehensive analysis of a chess game from the perspective of the user (identified by their userId).

Analyze the following chess game provided in PGN format. Provide a detailed, move-by-move report. For each significant move, offer an evaluation, judge whether it was a good move or a mistake (blunder, inaccuracy), and suggest concrete alternative moves with explanations.

After the move-by-move analysis, provide a final summary report. This report should cover the user's overall performance, including their strengths, weaknesses (e.g., opening, mid-game, endgame), and actionable advice for improvement.

User ID: {{{userId}}}
Game PGN:
{{{pgn}}}`,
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
