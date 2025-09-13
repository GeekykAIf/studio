'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating place suggestions based on a user's location.
 *
 * - getPlaceSuggestions - A function that provides a list of suggested places to visit near a given set of coordinates.
 * - PlaceSuggestionsInput - The input type for the getPlaceSuggestions function.
 * - PlaceSuggestionsOutput - The return type for the getPlaceSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {
  PlaceSuggestionsInputSchema,
  PlaceSuggestionsOutputSchema,
  type PlaceSuggestionsInput,
  type PlaceSuggestionsOutput,
} from '@/ai/schemas/place-suggestions';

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
