'use server';

import { getPlaceSuggestions as getPlaceSuggestionsFlow } from '@/ai/flows/place-suggestions';
import type { PlaceSuggestionsInput, PlaceSuggestionsOutput } from '@/ai/schemas/place-suggestions';

export async function getPlaceSuggestions(
  input: PlaceSuggestionsInput
): Promise<PlaceSuggestionsOutput> {
  try {
    const suggestions = await getPlaceSuggestionsFlow(input);
    return suggestions;
  } catch (error) {
    console.error('Error in getPlaceSuggestions server action:', error);
    throw new Error('Failed to fetch place suggestions from AI.');
  }
}
