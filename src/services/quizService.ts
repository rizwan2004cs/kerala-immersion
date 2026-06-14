import { callGroqJSON } from './groqClient';
import { TargetLanguage } from '../data/vocabData';
import { LANGUAGE_CONFIG } from './config';

export interface QuizQuestion {
    id: string;
    type: 'match' | 'audio' | 'fill';
    question: string;
    /** Correct answer in the target language script. */
    target: string;
    tamil: string;
    options: { text: string; isCorrect: boolean }[];
    explanation: string;
}

export interface ConversationScenario {
    id: string;
    location: string;
    context: string;
    teacherLine: {
        target: string;
        transliteration: string;
        english: string;
    };
    correctResponse: {
        target: string;
        transliteration: string;
        english: string;
    };
    wrongResponse: {
        target: string;
        transliteration: string;
        english: string;
    };
}

export async function generateBridgeQuiz(
    language: TargetLanguage,
    difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner',
    count: number = 5
): Promise<QuizQuestion[]> {
    const langName = LANGUAGE_CONFIG[language].name;
    const questions = await callGroqJSON<QuizQuestion[]>([
        {
            role: 'system',
            content: `You are a quiz generator for a Tamil-to-${langName} language learning app.`,
        },
        {
            role: 'user',
            content: `Generate ${count} Bridge Master quiz questions at "${difficulty}" level.
Each question tests a Tamil speaker's ability to identify the correct ${langName} translation.
Return a JSON object with a key "questions" containing an array. Each item has:
- "id": unique string
- "type": "match"
- "question": The question text (e.g., "What is the ${langName} word for 'rain'? (Tamil: mazhai)")
- "target": The correct ${langName} word (in ${langName} script)
- "tamil": The Tamil word being tested
- "options": array of 4 objects, each with "text" (string) and "isCorrect" (boolean). Exactly one should be correct. Options should be in ${langName} script.
- "explanation": A brief explanation of the etymology or connection (1 sentence)

Make questions that leverage Tamil-${langName} cognate relationships.`,
        },
    ]);

    // Shuffle option order so the correct answer is not always in the same slot.
    return questions.map((q) => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5),
    }));
}

export async function generateConversationScenario(
    language: TargetLanguage,
    location: string = 'Tea Shop'
): Promise<ConversationScenario> {
    const cfg = LANGUAGE_CONFIG[language];
    return callGroqJSON<ConversationScenario>([
        {
            role: 'system',
            content: `You generate realistic ${cfg.name} conversation scenarios for a language learning app targeting Tamil speakers.`,
        },
        {
            role: 'user',
            content: `Generate a conversation scenario set in a "${location}" in ${cfg.region}.
Return a single JSON object with:
- "id": unique string
- "location": "${location}"
- "context": Brief description of the scene (1 sentence)
- "teacherLine": { "target": ${cfg.name} script string, "transliteration": string, "english": string }
- "correctResponse": { "target": string, "transliteration": string, "english": string }
- "wrongResponse": { "target": string, "transliteration": string, "english": string }

Both responses should be plausible but only one should be contextually correct.
Use everyday conversational ${cfg.name}. Keep sentences short and practical.`,
        },
    ]);
}

export async function evaluatePronunciation(
    language: TargetLanguage,
    targetWord: string,
    userAttemptDescription: string
): Promise<{ score: number; feedback: string; tips: string }> {
    const langName = LANGUAGE_CONFIG[language].name;
    return callGroqJSON([
        {
            role: 'system',
            content: `You are a ${langName} pronunciation coach for Tamil speakers. You evaluate pronunciation attempts and give constructive feedback.`,
        },
        {
            role: 'user',
            content: `The user (a Tamil speaker) attempted to pronounce the ${langName} word "${targetWord}".
Their attempt sounded like: "${userAttemptDescription}".
Return JSON with:
- "score": integer 0-100 pronunciation accuracy
- "feedback": brief feedback on their attempt (1-2 sentences)
- "tips": specific pronunciation tip leveraging their Tamil knowledge (1 sentence)`,
        },
    ]);
}
