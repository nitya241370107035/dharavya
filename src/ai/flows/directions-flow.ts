'use server';
/**
 * @fileOverview An AI-powered directions and navigation assistant.
 * 
 * - getDirections - A function that generates a route from a starting point to a monument.
 * - DirectionsInputSchema - The input type for the getDirections function.
 * - DirectionsOutputSchema - The return type for the getDirections function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const DirectionsInputSchema = z.object({
  startLocation: z.string().describe("The user's starting point. Can be a named location or 'Current Location' for GPS-based detection."),
  destinationMonument: z.string().describe('The name of the destination monument.'),
  travelMode: z.enum(['Walking', 'Driving', 'Public Transport']).describe('The preferred mode of transport.'),
});
export type DirectionsInput = z.infer<typeof DirectionsInputSchema>;

const RouteWaypointSchema = z.object({
  name: z.string().describe("Name of the waypoint (e.g., street name, landmark)."),
  instruction: z.string().describe("Turn-by-turn instruction for this waypoint."),
});

export const DirectionsOutputSchema = z.object({
  summary: z.string().describe("A brief summary of the route, including total distance and estimated time."),
  route: z.array(RouteWaypointSchema).describe("A sequence of waypoints and instructions."),
  aiTips: z.array(z.string()).describe("Contextual tips for the journey, like nearby attractions or monument visiting hours."),
  mapImageUrl: z.string().url().describe("A URL for a static map image showing the route. Use a placeholder from picsum.photos."),
});
export type DirectionsOutput = z.infer<typeof DirectionsOutputSchema>;


export async function getDirections(input: DirectionsInput): Promise<DirectionsOutput> {
  return directionsFlow(input);
}

const prompt = ai.definePrompt({
    name: 'directionsPrompt',
    input: { schema: DirectionsInputSchema },
    output: { schema: DirectionsOutputSchema },
    prompt: `You are an AI-powered directions assistant for the Monumental India app. Your task is to provide clear and helpful directions from a user's starting location to a destination monument.

    User's Request:
    - Start Location: {{{startLocation}}}
    - Destination Monument: {{{destinationMonument}}}
    - Travel Mode: {{{travelMode}}}

    Based on this request, please generate the following:
    1.  **Summary**: A concise summary of the route, including the total distance and estimated travel time.
    2.  **Route**: A step-by-step route with clear, simple instructions for each waypoint.
    3.  **AI Tips**: Provide 2-3 helpful, contextual tips for the journey. These could include:
        -   Interesting landmarks to see along the way.
        -   The monument's opening/closing times or entry fees.
        -   Cultural etiquette or fun facts related to the destination.
    4.  **Map Image URL**: Generate a placeholder URL for a static map image using picsum.photos. The URL should be in the format https://picsum.photos/seed/your-seed/1200/800. Use a unique, relevant seed.

    Present the output in the required structured format.
    `,
});

const directionsFlow = ai.defineFlow(
  {
    name: 'directionsFlow',
    inputSchema: DirectionsInputSchema,
    outputSchema: DirectionsOutputSchema,
  },
  async (input) => {
    // In a real application, you would integrate with a mapping service like Google Maps API
    // to get real-time route data, traffic, and waypoints.
    // The user's 'Current Location' would be resolved to lat/long using the device's GPS.
    // For now, we will rely on the LLM's knowledge to generate a plausible route.
    
    const { output } = await prompt(input);
    return output!;
  }
);
