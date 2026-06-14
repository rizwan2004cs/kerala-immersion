import { GROQ_CONFIG } from './config';

export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export async function callGroq(
    messages: ChatMessage[],
    options?: { maxTokens?: number; temperature?: number }
): Promise<string> {
    try {
        const response = await fetch(GROQ_CONFIG.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${GROQ_CONFIG.apiKey}`,
            },
            body: JSON.stringify({
                model: GROQ_CONFIG.model,
                messages,
                max_tokens: options?.maxTokens || GROQ_CONFIG.maxTokens,
                temperature: options?.temperature ?? GROQ_CONFIG.temperature,
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Groq API error:', response.status, errorText);
            throw new Error(`Groq API error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices?.[0]?.message?.content || '';
    } catch (error) {
        console.error('Groq API call failed:', error);
        throw error;
    }
}

export async function callGroqJSON<T>(
    messages: ChatMessage[],
    options?: { maxTokens?: number; temperature?: number }
): Promise<T> {
    // Use Groq's native JSON mode for reliable structured output
    try {
        const response = await fetch(GROQ_CONFIG.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${GROQ_CONFIG.apiKey}`,
            },
            body: JSON.stringify({
                model: GROQ_CONFIG.model,
                messages,
                max_tokens: options?.maxTokens || 2048,
                temperature: options?.temperature ?? 0.4,
                response_format: { type: 'json_object' },
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Groq JSON API error:', response.status, errorText);
            throw new Error(`Groq API error: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || '{}';

        // Parse the JSON response
        let parsed = JSON.parse(content);

        // If the response is wrapped in an object with a single array key, unwrap it
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            const keys = Object.keys(parsed);
            if (keys.length === 1 && Array.isArray(parsed[keys[0]])) {
                parsed = parsed[keys[0]];
            }
        }

        return parsed as T;
    } catch (error) {
        console.error('Groq JSON call failed:', error);
        throw error;
    }
}

export async function transcribeAudio(fileUri: string, languageHint: string = 'ml'): Promise<string> {
    try {
        const formData = new FormData();
        formData.append('file', {
            uri: fileUri,
            name: 'recording.m4a',
            type: 'audio/m4a',
        } as any);
        formData.append('model', 'whisper-large-v3');
        formData.append('language', languageHint); // Hint at the spoken language (ml / kn)

        const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${GROQ_CONFIG.apiKey}`,
                // Note: Do not set Content-Type to multipart/form-data manually, fetch handles the boundary
            },
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Groq Whisper API error:', response.status, errorText);
            throw new Error(`Groq Whisper API error: ${response.status}`);
        }

        const data = await response.json();
        return data.text || '';
    } catch (error) {
        console.error('Groq Whisper call failed:', error);
        throw error;
    }
}
