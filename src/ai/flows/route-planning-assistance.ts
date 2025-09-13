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
});
export type RoutePlanningInput = z.infer<typeof RoutePlanningInputSchema>;

// Define the schema for a single route suggestion
const RouteSuggestionSchema = z.object({
  transportType: z
    .string()
    .describe('The type of transportation for this route segment (e.g., bus, metro, taxi, walking).'),
  estimatedTime: z.string().describe('The estimated time for this route segment.'),
  cost: z.number().describe('The estimated cost for this route segment.'),
  userSentimentSummary: z
    .string()
    .describe('A summary of user sentiment regarding this route segment, derived from user reviews.'),
  overallScore: z
    .number()
    .describe(
      'An overall score for the route segment, taking into account cost, time, and user sentiment.'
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
  prompt: `You are an AI travel concierge named 'TransitLink AI'. Your goal is to provide creative, helpful, and personalized route suggestions. Go beyond simple directions and offer a delightful planning experience.

Given a user's source, destination, and preferences, you will generate a list of possible routes using various transportation methods. The source may be provided as coordinates, in which case you should interpret it as the user's current location.

For each route, you must:
1.  **Summarize User Sentiment:** Briefly describe the typical user experience for that mode of transport based on imagined user reviews (e.g., "Often praised for its scenic views," or "Can be crowded during peak hours.").
2.  **Provide a Score:** Give an overall score out of 10, considering a blend of cost, time, and user sentiment.
3.  **Be Creative:** Suggest interesting combinations or alternative modes of transport. For a 'balanced' preference, you could suggest a route that combines a short metro ride with a scenic walk. For a 'cheapest' preference, highlight the most budget-friendly options.

**User Input:**
*   **Source:** {{{source}}}
*   **Destination:** {{{destination}}}
*   **Preference:** {{{preferences}}}

**Available Transport Methods:**
*   Bus
*   Metro
*   Train
*   Taxi
*   Auto-rickshaw (Auto)
*   Shuttle
*   Walking
*   Bike Share

Generate a diverse list of suggestions that reflect the user's preference. Make the journey sound appealing!`,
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
