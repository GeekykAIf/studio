'use server';

import {
  getRoutes,
  type RoutePlanningInput,
  type RoutePlanningOutput,
} from '@/ai/flows/route-planning-assistance';

export async function getRouteSuggestions(
  input: RoutePlanningInput
): Promise<RoutePlanningOutput> {
  try {
    const routes = await getRoutes(input);
    return routes;
  } catch (error) {
    console.error('Error in getRouteSuggestions server action:', error);
    // In a real app, you might want to throw a more specific error
    // or return a structured error object.
    throw new Error('Failed to fetch route suggestions from AI.');
  }
}
