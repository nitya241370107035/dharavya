// src/ai/flows/cultural-chatbot.ts
'use server';

/**
 * @fileOverview A cultural chatbot that answers questions about monuments.
 *
 * - culturalChatbot - A function that handles the chatbot interactions.
 * - CulturalChatbotInput - The input type for the culturalChatbot function.
 * - CulturalChatbotOutput - The return type for the culturalChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CulturalChatbotInputSchema = z.object({
  monumentName: z.string().describe('The name of the monument the user is asking about.'),
  query: z.string().describe('The user query about the monument.'),
});
export type CulturalChatbotInput = z.infer<typeof CulturalChatbotInputSchema>;

const CulturalChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type CulturalChatbotOutput = z.infer<typeof CulturalChatbotOutputSchema>;

export async function culturalChatbot(input: CulturalChatbotInput): Promise<CulturalChatbotOutput> {
  return culturalChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'culturalChatbotPrompt',
  input: {schema: CulturalChatbotInputSchema},
  output: {schema: CulturalChatbotOutputSchema},
  prompt: `You are a cultural chatbot that answers questions about monuments.

  You will be provided with the name of the monument and the user query.
  You will use this information to answer the user query about the monument.

  Monument Name: {{{monumentName}}}
  User Query: {{{query}}}

  Answer:`,
});

const culturalChatbotFlow = ai.defineFlow(
  {
    name: 'culturalChatbotFlow',
    inputSchema: CulturalChatbotInputSchema,
    outputSchema: CulturalChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
