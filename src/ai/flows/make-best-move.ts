
'use server';

/**
 * @fileOverview This file defines a Genkit flow for determining the best move in a chess game.
 *
 * - makeBestMove - A function that takes a FEN string and returns the best move.
 * - MakeBestMoveInput - The input type for the makeBestMove function.
 * - MakeBestMoveOutput - The return type for the makeBestMove function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MakeBestMoveInputSchema = z.object({
  fen: z.string().describe('The current state of the board in FEN format.'),
});
export type MakeBestMoveInput = z.infer<typeof MakeBestMoveInputSchema>;

const MakeBestMoveOutputSchema = z.object({
    move: z.string().describe('The best move in SAN format.'),
    reasoning: z.string().describe('A brief explanation of why this is the best move.')
});
export type MakeBestMoveOutput = z.infer<typeof MakeBestMoveOutputSchema>;

export async function makeBestMove(input: MakeBestMoveInput): Promise<MakeBestMoveOutput> {
  return makeBestMoveFlow(input);
}

const makeBestMovePrompt = ai.definePrompt({
  name: 'makeBestMovePrompt',
  input: {schema: MakeBestMoveInputSchema},
  output: {schema: MakeBestMoveOutputSchema},
  prompt: `You are a chess grandmaster. Given the following chess position in FEN format, determine the best possible move for the current player.

FEN: {{{fen}}}

Your response should be the single best move in Standard Algebraic Notation (SAN).`,
});

const makeBestMoveFlow = ai.defineFlow(
  {
    name: 'makeBestMoveFlow',
    inputSchema: MakeBestMoveInputSchema,
    outputSchema: MakeBestMoveOutputSchema,
  },
  async input => {
    const {output} = await makeBestMovePrompt(input);
    return output!;
  }
);
