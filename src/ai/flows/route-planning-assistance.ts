'use server';

/**
 * @fileOverview This file defines a Genkit flow for multimodal route planning, incorporating user preferences, transport options, and sentiment analysis of user reviews.
 *
 * - getRoutes - A function that provides multimodal route suggestions based on user input.
 * - RoutePlanningInput - The input type for the getRoutes function.
 * - RoutePlanningOutput - The return type for the getRoutes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the schema for the route planning input
const RoutePlanningInputSchema = z.object({
  source: z.string().describe('The starting location for the route. This could be a specific address or a phrase like "my current location" with lat/long coordinates.'),
  destination: z.string().describe('The destination location for the route.'),
  preferences: z
    .enum(['fastest', 'cheapest', 'balanced'])
    .describe('The user preference for route planning: fastest, cheapest, or balanced.'),
  notes: z.string().optional().describe('Any additional notes or preferences from the user to find the most suitable route.'),
});
export type RoutePlanningInput = z.infer<typeof RoutePlanningInputSchema>;

// Define a schema for a single segment of a route
const RouteSegmentSchema = z.object({
  transportType: z
    .string()
    .describe('The mode of transport for this segment (e.g., walk, bus, metro, taxi).'),
  duration: z.string().describe('The estimated duration for this segment (e.g., "15 min").'),
  cost: z.number().describe('The estimated cost for this segment in Indian Rupees (₹).'),
  details: z.string().describe('Specific details for this segment, like bus number or metro line.'),
});

// Define the schema for a single complete route suggestion
const RouteSuggestionSchema = z.object({
  routeName: z.string().describe('A descriptive name for the entire route (e.g., "The Scenic Metro Path").'),
  segments: z.array(RouteSegmentSchema).describe('The sequence of segments that make up this route.'),
  totalTime: z.string().describe('The total estimated time for the entire route.'),
  totalCost: z.number().describe('The total estimated cost for the entire route in Indian Rupees (₹).'),
  userSentimentSummary: z
    .string()
    .describe('A summary of user sentiment regarding this route, derived from imagined user reviews.'),
  overallScore: z
    .number()
    .min(1)
    .max(10)
    .describe(
      'An overall score out of 10 for the route, considering cost, time, and user sentiment.'
    ),
});

// Define the schema for the route planning output, which is a list of route suggestions
const RoutePlanningOutputSchema = z.array(RouteSuggestionSchema);
export type RoutePlanningOutput = z.infer<typeof RoutePlanningOutputSchema>;

// Exported function to get route suggestions
export async function getRoutes(input: RoutePlanningInput): Promise<RoutePlanningOutput> {
  return routePlanningFlow(input);
}

// Define the prompt for the route planning flow
const routePlanningPrompt = ai.definePrompt({
  name: 'routePlanningPrompt',
  input: {schema: RoutePlanningInputSchema},
  output: {schema: RoutePlanningOutputSchema},
  prompt: `You are an AI travel concierge named 'TransitLink AI'. Your goal is to provide creative, helpful, and personalized multimodal route suggestions. Go beyond simple directions and offer a delightful planning experience.

Given a user's source, destination, preferences, and any additional notes, you will generate a list of 3-4 distinct and plausible routes. The source may be provided as coordinates, in which case you should interpret it as the user's current location.

For each route, you must provide:
1.  **A Route Name:** A short, catchy name for the route (e.g., "Speedy Metro Hop", "Budget Bus Journey").
2.  **Route Segments:** A detailed breakdown of the journey into segments. Each segment must have:
    - \`transportType\`: The mode of transport (e.g., walk, bus, metro, taxi).
    - \`duration\`: Estimated time for the segment.
    - \`cost\`: Estimated cost in Indian Rupees (₹).
    - \`details\`: Specific info like a bus number ('Bus 74A'), metro line ('Blue Line'), or direction ('Walk towards City Park').
3.  **Totals:** The \`totalTime\` and \`totalCost\` for the entire route.
4.  **User Sentiment:** A brief, imagined summary of the user experience (e.g., "Praised for its scenic views, but can be crowded during peak hours.").
5.  **An Overall Score:** A score from 1 to 10, balancing cost, time, user sentiment and any additional user notes to determine suitability.

**User Input:**
*   **Source:** {{{source}}}
*   **Destination:** {{{destination}}}
*   **Preference:** {{{preferences}}}
*   **Notes:** {{{notes}}}

**Available Transport Methods:**
*   Bus
*   Metro
*   Train
*   Taxi
*   Auto-rickshaw (Auto)
*   Shuttle
*   Walking
*   Bike Share

Generate a diverse list of suggestions that reflect the user's preference and notes. For a 'balanced' preference, suggest a route that might combine a metro ride with a scenic walk. For 'cheapest', prioritize buses and walking. For 'fastest', prefer taxis and metro. If the user provides notes, heavily factor them into your suggestions. For example, if they mention "stroller access", avoid routes with many stairs. Ensure the generated data is realistic. Make the journey sound appealing!`,
});

// Define the Genkit flow for route planning
const routePlanningFlow = ai.defineFlow(
  {
    name: 'routePlanningFlow',
    inputSchema: RoutePlanningInputSchema,
    outputSchema: RoutePlanningOutputSchema,
  },
  async input => {
    // Call the route planning prompt with the input
    const {output} = await routePlanningPrompt(input);
    // Return the route suggestions
    return output!;
  }
);
