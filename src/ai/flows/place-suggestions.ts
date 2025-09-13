'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating place suggestions based on a user's location.
 *
 * - getPlaceSuggestions - A function that provides a list of suggested places to visit near a given set of coordinates.
 * - PlaceSuggestionsInput - The input type for the getPlaceSuggestions function.
 * - PlaceSuggestionsOutput - The return type for the getPlaceSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the schema for the place suggestions input
export const PlaceSuggestionsInputSchema = z.object({
  latitude: z.number().describe('The latitude of the user\'s location.'),
  longitude: z.number().describe('The longitude of the user\'s location.'),
});
export type PlaceSuggestionsInput = z.infer<typeof PlaceSuggestionsInputSchema>;

// Define a schema for a single suggested place
const SuggestedPlaceSchema = z.object({
  name: z.string().describe('The name of the suggested place.'),
  description: z.string().describe('A short, compelling description of the place.'),
  category: z.string().describe('The category of the place (e.g., Park, Museum, Restaurant, Landmark).'),
});

// Define the schema for the place suggestions output, which is a list of places
export const PlaceSuggestionsOutputSchema = z.array(SuggestedPlaceSchema);
export type PlaceSuggestionsOutput = z.infer<typeof PlaceSuggestionsOutputSchema>;

// Exported function to get place suggestions
export async function getPlaceSuggestions(input: PlaceSuggestionsInput): Promise<PlaceSuggestionsOutput> {
  return placeSuggestionsFlow(input);
}

// Define the prompt for the place suggestions flow
const placeSuggestionsPrompt = ai.definePrompt({
  name: 'placeSuggestionsPrompt',
  input: {schema: PlaceSuggestionsInputSchema},
  output: {schema: PlaceSuggestionsOutputSchema},
  prompt: `You are an expert travel guide. A user has provided their location, and you need to suggest 5 interesting and diverse places to visit nearby.

User's Location:
*   Latitude: {{{latitude}}}
*   Longitude: {{{longitude}}}

Provide a list of 5 suggestions. For each place, include its name, a brief, engaging description, and a category (like "Park", "Museum", "Restaurant", "Landmark", "Shopping"). Ensure the suggestions are varied and plausible for the general area a user might be in.`,
});

// Define the Genkit flow for place suggestions
const placeSuggestionsFlow = ai.defineFlow(
  {
    name: 'placeSuggestionsFlow',
    inputSchema: PlaceSuggestionsInputSchema,
    outputSchema: PlaceSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await placeSuggestionsPrompt(input);
    return output!;
  }
);
