'use server';

/**
 * @fileOverview AI opponent suggestion agent.
 *
 * - suggestOpponent - A function that suggests a chess opponent based on the user's skill level, activity, and mutual connections.
 * - SuggestOpponentInput - The input type for the suggestOpponent function.
 * - SuggestOpponentOutput - The return type for the suggestOpponent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOpponentInputSchema = z.object({
  skillLevel: z.string().describe('The skill level of the user (e.g., beginner, intermediate, advanced).'),
  activity: z.string().describe('The activity level of the user (e.g., frequent player, occasional player).'),
  mutualConnections: z.string().describe('A list of mutual connections or friends the user has.'),
});
export type SuggestOpponentInput = z.infer<typeof SuggestOpponentInputSchema>;

const SuggestOpponentOutputSchema = z.object({
  opponentSuggestion: z.string().describe('The suggested opponent for the user based on their skill level, activity, and mutual connections.'),
  reason: z.string().describe('The reason why this opponent was suggested.'),
});
export type SuggestOpponentOutput = z.infer<typeof SuggestOpponentOutputSchema>;

export async function suggestOpponent(input: SuggestOpponentInput): Promise<SuggestOpponentOutput> {
  return suggestOpponentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOpponentPrompt',
  input: {schema: SuggestOpponentInputSchema},
  output: {schema: SuggestOpponentOutputSchema},
  prompt: `You are an AI chess assistant that suggests opponents for users based on their skill level, activity, and mutual connections.\n\nGiven the following information about the user:\nSkill Level: {{{skillLevel}}}\nActivity: {{{activity}}}\nMutual Connections: {{{mutualConnections}}}\n\nSuggest an opponent and provide a reason for your suggestion. Be brief and concise.\n`,
});

const suggestOpponentFlow = ai.defineFlow(
  {
    name: 'suggestOpponentFlow',
    inputSchema: SuggestOpponentInputSchema,
    outputSchema: SuggestOpponentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
