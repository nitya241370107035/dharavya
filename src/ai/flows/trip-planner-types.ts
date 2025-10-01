import { z } from 'zod';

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

const EstimatedCostSchema = z.object({
  total: z.string().describe("The estimated total cost of the trip in Indian Rupees (INR)."),
  breakdown: z.array(z.object({
    item: z.string().describe("Description of the cost item (e.g., Monument Tickets, Food, Transport)."),
    cost: z.string().describe("Estimated cost for this item in INR."),
  })).describe("A breakdown of the estimated costs.")
});

export const TripPlannerOutputSchema = z.object({
  itinerary: z.array(z.union([MonumentStopSchema, RouteSegmentSchema])).describe('A sequence of monument visits and travel segments.'),
  estimatedCost: EstimatedCostSchema.describe("An estimation of the trip's total cost and a breakdown based on the selected budget."),
  recommendations: z.object({
    restaurants: z.array(z.string()).optional(),
    hotels: z.array(z.string()).optional(),
  }),
  aiTips: z.array(z.string()).describe('Real-time guidance and tips for the user.'),
});
export type TripPlannerOutput = z.infer<typeof TripPlannerOutputSchema>;
