import { z } from 'zod';

/**
 * @fileOverview Types and schemas for the AI-powered directions and navigation assistant.
 * 
 * - DirectionsInputSchema - The input schema for the getDirections function.
 * - DirectionsInput - The input type for the getDirections function.
 * - DirectionsOutputSchema - The output schema for the getDirections function.
 * - DirectionsOutput - The return type for the getDirections function.
 */

export const DirectionsInputSchema = z.object({
  startLocation: z.string().describe("The user's starting point. Can be a named location or 'Current Location' for GPS-based detection."),
  destinationMonument: z.string().describe('The name of the destination monument.'),
  travelMode: z.enum(['Walking', 'Driving', 'Public Transport', 'Flight']).describe('The preferred mode of transport.'),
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
