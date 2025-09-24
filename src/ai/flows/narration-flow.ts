
// src/ai/flows/narration-flow.ts
'use server';

/**
 * @fileOverview An AI flow for generating a narration script for a monument.
 * 
 * - generateNarration - A function that creates a script from monument details.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const NarrationInputSchema = z.object({
  name: z.string().describe('The name of the monument.'),
  history: z.string().describe('The history of the monument.'),
  architecture: z.string().describe('The architecture of the monument.'),
  funFacts: z.string().describe('Fun facts about the monument.'),
});
type NarrationInput = z.infer<typeof NarrationInputSchema>;

const NarrationOutputSchema = z.object({
  script: z.string().describe('A combined, flowing narration script.'),
});
type NarrationOutput = z.infer<typeof NarrationOutputSchema>;


export async function generateNarration(input: NarrationInput): Promise<NarrationOutput> {
  return narrationFlow(input);
}

const prompt = ai.definePrompt({
    name: 'narrationPrompt',
    input: { schema: NarrationInputSchema },
    output: { schema: NarrationOutputSchema },
    prompt: `You are an expert storyteller and tour guide for "Monumental India". Your task is to combine the provided details about a monument into a single, engaging, and conversational narration script.

    The script should flow naturally from one topic to the next. Start by introducing the monument. Then, weave together its history, its architectural marvels, and finally, share some interesting fun facts.

    Keep the tone friendly and informative. The script will be used for a text-to-speech feature in an AR app.

    Monument Name: {{{name}}}
    History: {{{history}}}
    Architecture: {{{architecture}}}
    Fun Facts: {{{funFacts}}}

    Combine these points into a single, cohesive paragraph for the narration script.
    `,
});

const narrationFlow = ai.defineFlow(
  {
    name: 'narrationFlow',
    inputSchema: NarrationInputSchema,
    outputSchema: NarrationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
