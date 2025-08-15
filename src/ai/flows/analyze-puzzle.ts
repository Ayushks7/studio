
'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing a user's solution to a chess puzzle.
 *
 * - analyzePuzzle - A function that analyzes a user's puzzle solution and provides feedback.
 * - AnalyzePuzzleInput - The input type for the analyzePuzzle function.
 * - AnalyzePuzzleOutput - The return type for the analyzePuzzle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePuzzleInputSchema = z.object({
  pgn: z.string().describe("The user's attempted solution in PGN format."),
  startingFen: z.string().describe("The starting position of the puzzle in FEN format."),
  solution: z.string().describe("The correct, optimal solution moves in SAN format, separated by spaces."),
});
export type AnalyzePuzzleInput = z.infer<typeof AnalyzePuzzleInputSchema>;

const AnalyzePuzzleOutputSchema = z.object({
  report: z.string().describe("A detailed report comparing the user's solution to the optimal one. Explain why the user's moves were good or bad, and why the optimal solution is better. Provide clear, concise, and encouraging feedback."),
});
export type AnalyzePuzzleOutput = z.infer<typeof AnalyzePuzzleOutputSchema>;

export async function analyzePuzzle(input: AnalyzePuzzleInput): Promise<AnalyzePuzzleOutput> {
  return analyzePuzzleFlow(input);
}

const analyzePuzzlePrompt = ai.definePrompt({
  name: 'analyzePuzzlePrompt',
  input: {schema: AnalyzePuzzleInputSchema},
  output: {schema: AnalyzePuzzleOutputSchema},
  prompt: `You are an expert chess tutor. Your task is to analyze a user's attempt at solving a chess puzzle and provide constructive feedback.

The puzzle started from this FEN position:
{{{startingFen}}}

The user's attempted solution was (in PGN):
{{{pgn}}}

The correct, optimal solution is:
{{{solution}}}

Please generate a report that does the following:
1.  Acknowledge the user's attempt. If they were successful, praise them.
2.  Compare the user's move sequence with the optimal solution.
3.  If the user's solution was incorrect or suboptimal, explain their mistakes. Clearly describe why the moves were not the best and what the negative consequences were.
4.  Explain why the correct solution is optimal, describing the tactical or strategic ideas behind each move.
5.  Keep the tone encouraging, helpful, and easy to understand for a chess beginner or intermediate player.`,
});

const analyzePuzzleFlow = ai.defineFlow(
  {
    name: 'analyzePuzzleFlow',
    inputSchema: AnalyzePuzzleInputSchema,
    outputSchema: AnalyzePuzzleOutputSchema,
  },
  async input => {
    const {output} = await analyzePuzzlePrompt(input);
    return output!;
  }
);
