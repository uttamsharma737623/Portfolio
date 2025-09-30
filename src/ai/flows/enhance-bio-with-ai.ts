'use server';

/**
 * @fileOverview An AI agent that enhances a user's bio.
 *
 * - enhanceBioWithAI - A function that takes a user's bio and returns an enhanced version.
 * - EnhanceBioWithAIInput - The input type for the enhanceBioWithAI function.
 * - EnhanceBioWithAIOutput - The return type for the enhanceBioWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceBioWithAIInputSchema = z.object({
  bio: z.string().describe('The user\u2019s current bio.'),
});
export type EnhanceBioWithAIInput = z.infer<typeof EnhanceBioWithAIInputSchema>;

const EnhanceBioWithAIOutputSchema = z.object({
  enhancedBio: z.string().describe('The enhanced version of the user\u2019s bio.'),
});
export type EnhanceBioWithAIOutput = z.infer<typeof EnhanceBioWithAIOutputSchema>;

export async function enhanceBioWithAI(input: EnhanceBioWithAIInput): Promise<EnhanceBioWithAIOutput> {
  return enhanceBioWithAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceBioWithAIPrompt',
  input: {schema: EnhanceBioWithAIInputSchema},
  output: {schema: EnhanceBioWithAIOutputSchema},
  prompt: `You are an expert copywriter specializing in crafting compelling personal biographies.

  Please enhance the following bio to be more engaging and professional:

  Original Bio: {{{bio}}}

  Enhanced Bio:`,
});

const enhanceBioWithAIFlow = ai.defineFlow(
  {
    name: 'enhanceBioWithAIFlow',
    inputSchema: EnhanceBioWithAIInputSchema,
    outputSchema: EnhanceBioWithAIOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
