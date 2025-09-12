'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting popular nail styles and treatments.
 *
 * @file AISalonStyleSuggestion - A function that suggests popular nail styles and treatments.
 * @file AISalonStyleSuggestionInput - The input type for the AISalonStyleSuggestion function.
 * @file AISalonStyleSuggestionOutput - The return type for the AISalonStyleSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISalonStyleSuggestionInputSchema = z.object({
  location: z
    .string()
    .describe('The location of the user to find nearby salons.'),
  trendingTopic: z
    .string()
    .optional()
    .describe(
      'An optional trending topic or event that might influence nail style preferences.'
    ),
});
export type AISalonStyleSuggestionInput = z.infer<
  typeof AISalonStyleSuggestionInputSchema
>;

const AISalonStyleSuggestionOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of AI-generated suggestions for nail styles and treatments.'),
});
export type AISalonStyleSuggestionOutput = z.infer<
  typeof AISalonStyleSuggestionOutputSchema
>;

export async function aiSalonStyleSuggestion(
  input: AISalonStyleSuggestionInput
): Promise<AISalonStyleSuggestionOutput> {
  return aiSalonStyleSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSalonStyleSuggestionPrompt',
  input: {schema: AISalonStyleSuggestionInputSchema},
  output: {schema: AISalonStyleSuggestionOutputSchema},
  prompt: `You are a helpful AI assistant that suggests popular nail styles and treatments available at nearby salons.

  Location: {{{location}}}
  Trending Topic: {{#if trendingTopic}}{{{trendingTopic}}}{{else}}None{{/if}}

  Based on the location and any trending topics, suggest 3-5 popular nail styles and treatments.  Do not explain your reasoning.
  Return the result as a numbered list.
  `,
});

const aiSalonStyleSuggestionFlow = ai.defineFlow(
  {
    name: 'aiSalonStyleSuggestionFlow',
    inputSchema: AISalonStyleSuggestionInputSchema,
    outputSchema: AISalonStyleSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
