'use server';

/**
 * @fileOverview An AI agent that suggests approvers for a request based on its content.
 *
 * - suggestApprovers - A function that suggests approvers for a given request.
 * - SuggestApproversInput - The input type for the suggestApprovers function.
 * - SuggestApproversOutput - The return type for the suggestApprovers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestApproversInputSchema = z.object({
  requestContent: z
    .string()
    .describe('The content of the request, including title and description.'),
  pastApprovalPatterns: z
    .string()
    .optional()
    .describe(
      'Past approval patterns, including request content and assigned approvers.'
    ),
  configurableKeywords: z
    .string()
    .optional()
    .describe(
      'Configurable keywords to match against request content and identify relevant approvers.'
    ),
});

export type SuggestApproversInput = z.infer<typeof SuggestApproversInputSchema>;

const SuggestApproversOutputSchema = z.object({
  suggestedApprovers: z
    .array(z.string())
    .describe(
      'An array of suggested approvers based on the request content and configured keywords.'
    ),
  reasoning: z
    .string()
    .optional()
    .describe('The reasoning behind the suggested approvers.'),
});

export type SuggestApproversOutput = z.infer<typeof SuggestApproversOutputSchema>;

export async function suggestApprovers(
  input: SuggestApproversInput
): Promise<SuggestApproversOutput> {
  return suggestApproversFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestApproversPrompt',
  input: {schema: SuggestApproversInputSchema},
  output: {schema: SuggestApproversOutputSchema},
  prompt: `You are an AI assistant designed to suggest approvers for requests based on their content.

Analyze the request content and identify the most relevant approvers based on the following information:

Request Content: {{{requestContent}}}

{% if pastApprovalPatterns %}
Past Approval Patterns: {{{pastApprovalPatterns}}}
{% endif %}

{% if configurableKeywords %}
Configurable Keywords: {{{configurableKeywords}}}
{% endif %}

Suggest a list of approvers who would be best suited to handle this request.
Explain your reasoning for suggesting these approvers.

Format your response as a JSON object with "suggestedApprovers" and "reasoning" fields.
`, // Added Handlebars syntax
});

const suggestApproversFlow = ai.defineFlow(
  {
    name: 'suggestApproversFlow',
    inputSchema: SuggestApproversInputSchema,
    outputSchema: SuggestApproversOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
