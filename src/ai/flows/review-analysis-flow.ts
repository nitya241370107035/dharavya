// src/ai/flows/review-analysis-flow.ts
'use server';

/**
 * @fileOverview An AI flow for analyzing the sentiment of user reviews.
 * 
 * - analyzeReviewSentiment - A function that analyzes a review and returns its sentiment.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const ReviewAnalysisInputSchema = z.object({
  reviewText: z.string().describe('The text content of the user review.'),
});
export type ReviewAnalysisInput = z.infer<typeof ReviewAnalysisInputSchema>;

export const ReviewAnalysisOutputSchema = z.object({
  sentiment: z.enum(['Positive', 'Negative', 'Neutral']).describe('The overall sentiment of the review.'),
  reasoning: z.string().describe('A brief explanation for the sentiment classification.'),
});
export type ReviewAnalysisOutput = z.infer<typeof ReviewAnalysisOutputSchema>;


export async function analyzeReviewSentiment(input: ReviewAnalysisInput): Promise<ReviewAnalysisOutput> {
  return reviewAnalysisFlow(input);
}

const prompt = ai.definePrompt({
    name: 'reviewAnalysisPrompt',
    input: { schema: ReviewAnalysisInputSchema },
    output: { schema: ReviewAnalysisOutputSchema },
    prompt: `You are an expert in sentiment analysis. Your task is to analyze the following user review for the "Monumental India" app and determine if the sentiment is Positive, Negative, or Neutral.

    User Review:
    "{{{reviewText}}}"

    Please provide the sentiment and a brief reasoning for your classification. For example, if a review says "The app is okay, but it crashed once," you might classify it as Neutral because it contains both positive and negative elements.
    `,
});

const reviewAnalysisFlow = ai.defineFlow(
  {
    name: 'reviewAnalysisFlow',
    inputSchema: ReviewAnalysisInputSchema,
    outputSchema: ReviewAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
