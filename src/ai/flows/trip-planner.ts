'use server';

/**
 * @fileOverview An AI-powered trip planner for visiting Indian monuments.
 * 
 * - planTrip - A function that generates a trip itinerary based on user preferences.
 * - TripPlannerInput - The input type for the planTrip function.
 * - TripPlannerOutput - The return type for the planTrip function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const TripPlannerInputSchema = z.object({
  monuments: z.array(z.string()).describe('A list of monument names to include in the trip.'),
  travelMode: z.enum(['Bus', 'Train', 'Car', 'Flight', 'Walking']).describe('The preferred mode of travel.'),
  timeAvailable: z.enum(['Half-day', 'Full-day', 'Multiple days']).describe('The total time available for the trip.'),
  budgetLevel: z.enum(['Low', 'Medium', 'High']).describe('The budget level for the trip.'),
  interestType: z.array(z.string()).describe('User interests to tailor recommendations (e.g., History, Architecture).'),
  userLocation: z.string().optional().describe('The user\'s current location for real-time recommendations.'),
});
export type TripPlannerInput = z.infer<typeof TripPlannerInputSchema>;

const MonumentStopSchema = z.object({
    monumentName: z.string(),
    estimatedVisitingTime: z.string(),
    bestTimeToVisit: z.string(),
    reasoning: z.string().describe("Reason for including this stop and its placement in the itinerary."),
});

const RouteSegmentSchema = z.object({
    from: z.string(),
    to: z.string(),
    travelMode: z.string(),
    estimatedTime: z.string(),
    directions: z.string().describe("Brief, high-level directions."),
});

export const TripPlannerOutputSchema = z.object({
  itinerary: z.array(z.union([MonumentStopSchema, RouteSegmentSchema])).describe('A sequence of monument visits and travel segments.'),
  recommendations: z.object({
    restaurants: z.array(z.string()).optional(),
    hotels: z.array(z.string()).optional(),
  }),
  aiTips: z.array(z.string()).describe('Real-time guidance and tips for the user.'),
});
export type TripPlannerOutput = z.infer<typeof TripPlannerOutputSchema>;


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

    The final output should be a structured itinerary. The itinerary should be an array of stops and travel segments.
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
