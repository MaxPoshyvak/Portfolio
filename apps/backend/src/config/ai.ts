import { env } from 'src/config/env';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

// OpenRouter tries them in order, so the terminal keeps working when a model is removed.
const MODELS = ['deepseek/deepseek-v4.1-flash-1214', 'openai/gpt-6-luna'];
// Answers are at most 50 words. Without a limit OpenRouter reserves credits for the longest possible answer.
const MAX_TOKENS = 300;

interface OpenRouterResponse {
    choices?: Array<{
        message?: {
            content?: string;
        };
    }>;
}

async function callOpenRouter(systemPrompt: string, userPrompt: string): Promise<string> {
    try {
        const response = await fetch(OPENROUTER_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
            },
            body: JSON.stringify({
                models: MODELS,
                max_tokens: MAX_TOKENS,
                reasoning: { enabled: false },
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt },
                ],
                temperature: 0.4,
            }),
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(`OpenRouter API error: ${response.status} - ${errorData}`);
        }

        const data = (await response.json()) as OpenRouterResponse;

        const text = data?.choices?.[0]?.message?.content;

        if (!text) {
            throw new Error('Empty or invalid response structure from OpenRouter');
        }

        return text;
    } catch (error) {
        console.error('[OpenRouter Service] Failed to fetch completion:', error);
        throw error;
    }
}

export { callOpenRouter };
