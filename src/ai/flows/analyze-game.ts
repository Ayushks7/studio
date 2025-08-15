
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

const MoveAnalysisSchema = z.object({
  moveNumber: z.number().describe("The move number in the game."),
  move: z.string().describe("The move made in Standard Algebraic Notation (e.g., 'e4', 'Nf3')."),
  evaluation: z.string().describe("A brief evaluation of the move (e.g., 'Excellent', 'Good', 'Inaccuracy', 'Mistake', 'Blunder')."),
  commentary: z.string().describe("A detailed explanation of why the move was good or bad, and what the strategic implications were."),
  bestAlternative: z.string().optional().describe("The suggested best alternative move in SAN, if the original move was suboptimal."),
});

const AnalyzeGameOutputSchema = z.object({
  summary: z.string().describe("A high-level summary of the user's performance, covering strengths, weaknesses, and key moments in the game."),
  moveAnalysis: z.array(MoveAnalysisSchema).describe("A detailed, move-by-move analysis of the most significant moves in the game."),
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

Analyze the following chess game provided in PGN format. Identify the 5-7 most significant moves made by the user. For each of these key moves, you must provide:
1. The move number.
2. The move in SAN.
3. An evaluation (Excellent, Good, Inaccuracy, Mistake, Blunder).
4. Detailed commentary on the move's impact.
5. The best alternative move if the user's move was not optimal.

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
