// This is an AR interaction guidance AI agent.
//
// - getGuidance - A function that provides guidance for AR interactions and the monument placement game.
// - ARInteractionGuidanceInput - The input type for the getGuidance function.
// - ARInteractionGuidanceOutput - The return type for the getGuidance function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ARInteractionGuidanceInputSchema = z.object({
  userAction: z
    .string()
    .describe('The action performed by the user in the app.'),
  monumentName: z.string().optional().describe('The name of the monument being interacted with.'),
  language: z.string().describe('The language in which the guidance should be provided.'),
});

export type ARInteractionGuidanceInput = z.infer<typeof ARInteractionGuidanceInputSchema>;

const ARInteractionGuidanceOutputSchema = z.object({
  guidanceText: z.string().describe('The guidance text to display to the user.'),
});

export type ARInteractionGuidanceOutput = z.infer<typeof ARInteractionGuidanceOutputSchema>;

export async function getGuidance(input: ARInteractionGuidanceInput): Promise<ARInteractionGuidanceOutput> {
  return arInteractionGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'arInteractionGuidancePrompt',
  input: {
    schema: ARInteractionGuidanceInputSchema,
  },
  output: {schema: ARInteractionGuidanceOutputSchema},
  prompt: `You are an AI assistant in an AR application called Monumental India that guides users through the app's AR interactions and monument placement game.

  The user is currently interacting with the AR features or the monument placement game. Provide clear and concise guidance based on the user's actions, the current monument (if applicable), and the selected language.

  User Action: {{{userAction}}}
  Monument Name: {{#if monumentName}}{{{monumentName}}}{{else}}None{{/if}}
  Language: {{{language}}}

  Provide guidance in the specified language to help the user understand how to play the game successfully or interact with the AR features effectively. Adapt the guidance based on usage data to improve the user experience. Be succinct.

  Respond directly with the guidance text. Do not include any additional information or context. If the user action is not recognized, respond with a generic greeting in the language specified. Do not indicate that the user action is unrecognized.

  Examples:
  - If the user is placing a monument, guide them on how to rotate and scale the monument for optimal placement.
  - If the user is playing the monument placement game, explain how to drag and drop monuments on the map and earn points based on accuracy. Start with "Welcome to the Monument Placement Game!".
  - If the user is interacting with a 3D model, suggest exploring different angles and reading the information cards.
`,
});

const arInteractionGuidanceFlow = ai.defineFlow(
  {
    name: 'arInteractionGuidanceFlow',
    inputSchema: ARInteractionGuidanceInputSchema,
    outputSchema: ARInteractionGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
