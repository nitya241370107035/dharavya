// src/ai/flows/ai-agent-onboarding.ts
'use server';

/**
 * @fileOverview AI-powered virtual guide for onboarding new users.
 *
 * - aiAgentOnboarding - A function that provides onboarding assistance using an AI virtual guide.
 * - AIAgentOnboardingInput - The input type for the aiAgentOnboarding function.
 * - AIAgentOnboardingOutput - The return type for the aiAgentOnboarding function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIAgentOnboardingInputSchema = z.object({
  userQuery: z.string().describe('The user query or request for assistance.'),
  appFeatures: z.array(z.string()).describe('A list of available app features.'),
});
export type AIAgentOnboardingInput = z.infer<typeof AIAgentOnboardingInputSchema>;

const AIAgentOnboardingOutputSchema = z.object({
  response: z.string().describe('The AI agent response to the user query.'),
});
export type AIAgentOnboardingOutput = z.infer<typeof AIAgentOnboardingOutputSchema>;

export async function aiAgentOnboarding(input: AIAgentOnboardingInput): Promise<AIAgentOnboardingOutput> {
  return aiAgentOnboardingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAgentOnboardingPrompt',
  input: {schema: AIAgentOnboardingInputSchema},
  output: {schema: AIAgentOnboardingOutputSchema},
  prompt: `You are a virtual AI guide for a mobile application called Monumental India, designed to help new users understand the app's features and functionality.

  The application has the following features:
  {{#each appFeatures}}
    - {{this}}
  {{/each}}

  A user has the following question: {{{userQuery}}}

  Provide a helpful and concise response to the user, explaining how they can use the app to achieve their goals. The response should be no more than three sentences.
  `,
});

const aiAgentOnboardingFlow = ai.defineFlow(
  {
    name: 'aiAgentOnboardingFlow',
    inputSchema: AIAgentOnboardingInputSchema,
    outputSchema: AIAgentOnboardingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
