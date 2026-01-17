// src/ai/flows/generate-character-synopsis.ts
'use server';

/**
 * @fileOverview Generates a character synopsis using GenAI if no official bio is available.
 *
 * - generateCharacterSynopsis - A function that generates a character synopsis.
 * - GenerateCharacterSynopsisInput - The input type for the generateCharacterSynopsis function.
 * - GenerateCharacterSynopsisOutput - The return type for the generateCharacterSynopsis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCharacterSynopsisInputSchema = z.object({
  name: z.string().describe('The name of the character.'),
  species: z.string().describe('The species of the character.'),
  origin: z.string().describe('The origin of the character.'),
  status: z.string().describe('The status of the character (e.g., alive, dead, unknown).'),
  gender: z.string().describe('The gender of the character.'),
});
export type GenerateCharacterSynopsisInput = z.infer<typeof GenerateCharacterSynopsisInputSchema>;

const GenerateCharacterSynopsisOutputSchema = z.object({
  synopsis: z.string().describe('A brief synopsis of the character, avoiding significant spoilers.'),
});
export type GenerateCharacterSynopsisOutput = z.infer<typeof GenerateCharacterSynopsisOutputSchema>;

export async function generateCharacterSynopsis(
  input: GenerateCharacterSynopsisInput
): Promise<GenerateCharacterSynopsisOutput> {
  return generateCharacterSynopsisFlow(input);
}

const generateCharacterSynopsisPrompt = ai.definePrompt({
  name: 'generateCharacterSynopsisPrompt',
  input: {schema: GenerateCharacterSynopsisInputSchema},
  output: {schema: GenerateCharacterSynopsisOutputSchema},
  prompt: `You are tasked with generating a brief, engaging character synopsis for a Rick and Morty character.
  The synopsis should be approximately 50-75 words long and avoid major spoilers.
  Focus on introducing the character's key attributes, personality, and role in the show, based on available details.

  Character Name: {{name}}
  Species: {{species}}
  Origin: {{origin}}
  Status: {{status}}
  Gender: {{gender}}

  Synopsis:`,
});

const generateCharacterSynopsisFlow = ai.defineFlow(
  {
    name: 'generateCharacterSynopsisFlow',
    inputSchema: GenerateCharacterSynopsisInputSchema,
    outputSchema: GenerateCharacterSynopsisOutputSchema,
  },
  async input => {
    const {output} = await generateCharacterSynopsisPrompt(input);
    return output!;
  }
);
