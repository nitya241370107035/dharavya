'use server';

/**
 * @fileOverview An AI-powered trip planner for visiting Indian monuments.
 * 
 * - planTrip - A function that generates a trip itinerary based on user preferences.
 */

import { ai } from '@/ai/genkit';
import { TripPlannerInputSchema, TripPlannerOutputSchema, type TripPlannerInput, type TripPlannerOutput } from './trip-planner-types';


export async function planTrip(input: TripPlannerInput): Promise<TripPlannerOutput> {
  return tripPlannerFlow(input);
}

const prompt = ai.definePrompt({
    name: 'tripPlannerPrompt',
    input: { schema: TripPlannerInputSchema },
    output: { schema: TripPlannerOutputSchema },
    prompt: `You are an expert trip planner for cultural heritage sites in India. Your task is to create an optimized and engaging travel itinerary for a user based on their preferences.

    User Preferences:
    - Monuments to visit: {{#each monuments}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
    - Travel Mode: {{{travelMode}}}
    - Time Available: {{{timeAvailable}}}
    - Budget: {{{budgetLevel}}}
    - Interests: {{#each interestType}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
    {{#if userLocation}}- Current Location: {{{userLocation}}}{{/if}}

    Based on these preferences, create a detailed itinerary.
    1.  **Optimize Route**: Arrange the monuments in a logical sequence to minimize travel time.
    2.  **Estimate Times**: Provide an estimated visiting time for each monument and travel time between them.
    3.  **Provide Details**: For each monument, include the best time to visit.
    4.  **Add Recommendations**: Suggest nearby restaurants and hotels that fit the user's budget.
    5.  **Give AI Tips**: Provide helpful, dynamic tips for the trip. For example, suggest alternative routes if there's traffic, or mention a local event happening near a monument.
    6.  **Estimate Costs**: Provide a realistic cost estimation for the trip based on the user's budget level. Include an estimated total cost and a breakdown for major categories like "Monument Tickets", "Food", and "Transport". Present all costs in Indian Rupees (INR).

    The final output should be a structured response containing the itinerary, cost estimates, recommendations, and AI tips.
    `,
});

const tripPlannerFlow = ai.defineFlow(
  {
    name: 'tripPlannerFlow',
    inputSchema: TripPlannerInputSchema,
    outputSchema: TripPlannerOutputSchema,
  },
  async (input) => {
    // In a real application, you would fetch monument details, real-time traffic, etc.
    // For now, we will just rely on the LLM's knowledge.
    
    const { output } = await prompt(input);
    return output!;
  }
);
