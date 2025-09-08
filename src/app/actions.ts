'use server';

import { aiProblemAssistant, type AIProblemAssistantInput } from '@/ai/flows/ai-problem-assistant';

export async function getAIHint(input: AIProblemAssistantInput) {
    try {
        const result = await aiProblemAssistant(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        return { success: false, error: `Failed to get hint from AI assistant. ${errorMessage}` };
    }
}
