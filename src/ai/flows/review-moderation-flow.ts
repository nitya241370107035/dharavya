// src/ai/flows/review-moderation-flow.ts
'use server';

/**
 * @fileOverview An AI flow for moderating user-submitted reviews.
 * 
 * - moderateReview - A function that checks a review for inappropriate content.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const ReviewModerationInputSchema = z.object({
  reviewText: z.string().describe('The text content of the user review to be moderated.'),
});
export type ReviewModerationInput = z.infer<typeof ReviewModerationInputSchema>;

export const ReviewModerationOutputSchema = z.object({
  decision: z.enum(['allow', 'flag', 'deny']).describe('The moderation decision. "allow" if the content is safe, "flag" for admin review, or "deny" for clearly inappropriate content.'),
  reasoning: z.string().describe('A brief explanation for the moderation decision, especially if not "allow".'),
});
export type ReviewModerationOutput = z.infer<typeof ReviewModerationOutputSchema>;


export async function moderateReview(input: ReviewModerationInput): Promise<ReviewModerationOutput> {
  return reviewModerationFlow(input);
}

const prompt = ai.definePrompt({
    name: 'reviewModerationPrompt',
    input: { schema: ReviewModerationInputSchema },
    output: { schema: ReviewModerationOutputSchema },
    prompt: `You are a content moderator for a travel app called "Monumental India". Your job is to review user-submitted comments for monuments and ensure they are appropriate.

    Please analyze the following review text:
    "{{{reviewText}}}"

    Your task is to classify the review based on the following criteria:
    - **allow**: The review is respectful, relevant, and does not contain any harmful or offensive content.
    - **flag**: The review is ambiguous, contains mild profanity, or is off-topic but not malicious. It should be flagged for a human moderator to review.
    - **deny**: The review contains clear hate speech, spam, harassment, personal information, or is malicious in any way.

    Provide your decision and a brief reasoning.
    `,
});

const reviewModerationFlow = ai.defineFlow(
  {
    name: 'reviewModerationFlow',
    inputSchema: ReviewModerationInputSchema,
    outputSchema: ReviewModerationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
