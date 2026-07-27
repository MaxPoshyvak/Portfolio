import { env } from 'src/config/env';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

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
                model: 'xiaomi/mimo-v2.5',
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
