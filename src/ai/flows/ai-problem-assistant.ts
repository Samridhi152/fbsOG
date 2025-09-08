'use server';

/**
 * @fileOverview An AI assistant that provides hints and alternative explanations for coding problems in a tutoring format.
 *
 * - aiProblemAssistant - A function that handles the problem assistance process.
 * - AIProblemAssistantInput - The input type for the aiProblemAssistant function.
 * - AIProblemAssistantOutput - The return type for the aiProblemAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIProblemAssistantInputSchema = z.object({
  problemDescription: z.string().describe('The description of the coding problem.'),
  userCode: z.string().optional().describe('The user code for the problem, if available.'),
  userInfo: z.string().optional().describe('Any other information about the user, such as skill level.'),
});
export type AIProblemAssistantInput = z.infer<typeof AIProblemAssistantInputSchema>;

const AIProblemAssistantOutputSchema = z.object({
  explanation: z.string().describe('An explanation of the problem and potential solutions, tailored to the user.'),
  hint: z.string().optional().describe('A hint to help the user solve the problem, if needed.'),
});
export type AIProblemAssistantOutput = z.infer<typeof AIProblemAssistantOutputSchema>;

export async function aiProblemAssistant(input: AIProblemAssistantInput): Promise<AIProblemAssistantOutput> {
  return aiProblemAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProblemAssistantPrompt',
  input: {schema: AIProblemAssistantInputSchema},
  output: {schema: AIProblemAssistantOutputSchema},
  prompt: `You are an expert coding tutor. A student is working on the following problem:\n\nProblem Description: {{{problemDescription}}}\n\nUser Code (if available):\n{{{userCode}}}\n\nAdditional User Info: {{{userInfo}}}\n\nProvide a helpful explanation of the problem, tailored to the user's skill level. If the user's code has issues, gently point them out.  Also, provide a hint that can nudge them forward without giving away the answer directly. Make sure the hint is helpful and relevant to their code.
\nIf the user has not provided code, give a general explanation of the problem and suggest a potential approach, along with a relevant hint. Make sure that the explanation and hint are provided in a tutoring format. Do not directly give away answers to the user.\n\nOutput format: The output should consist of the explanation of the problem and the hint to solve the problem. The output should be in a JSON format. 
\nMake sure that the response can be parsed by JSON.parse.\n\nExample of expected output:\n{
  "explanation": "The problem requires you to...",
  "hint": "Consider using..."
}
`,
});

const aiProblemAssistantFlow = ai.defineFlow(
  {
    name: 'aiProblemAssistantFlow',
    inputSchema: AIProblemAssistantInputSchema,
    outputSchema: AIProblemAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
