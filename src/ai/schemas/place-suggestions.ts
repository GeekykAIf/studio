import {z} from 'genkit';

// Define the schema for the place suggestions input
export const PlaceSuggestionsInputSchema = z.object({
  latitude: z.number().describe("The latitude of the user's location."),
  longitude: z.number().describe("The longitude of the user's location."),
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
