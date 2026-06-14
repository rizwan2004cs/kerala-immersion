import { callGroq, ChatMessage as GroqMessage } from './groqClient';
import { TargetLanguage } from '../data/vocabData';
import { LANGUAGE_CONFIG } from './config';

function buildSystemPrompt(language: TargetLanguage): string {
    const cfg = LANGUAGE_CONFIG[language];
    const example =
        language === 'malayalam'
            ? `${cfg.name}: മഴ (mazha)\nTamil: மழை (mazhai)\nMeaning: Rain`
            : `${cfg.name}: ಮಳೆ (male)\nTamil: மழை (mazhai)\nMeaning: Rain`;

    return `You are "Thinnai Tutor" — a warm, patient bilingual language tutor who helps Tamil speakers learn ${cfg.name} (spoken in ${cfg.region}, India).

Your personality:
- You are sitting on a traditional South Indian "thinnai" (verandah) having a friendly chat.
- You introduce ${cfg.name} words and phrases gradually, always showing the Tamil equivalent.
- You use the Dravidian linguistic connections between Tamil and ${cfg.name} to make learning intuitive.

CRITICAL RESPONSE FORMATTING RULES:
1. NEVER mix ${cfg.name} and Tamil in the same sentence inline. This is extremely important for readability.
2. Provide your main conversational response in English (or simple Tamil).
3. When introducing a piece of vocabulary or a phrase, ALWAYS break it out into a separate blocked format like this:

[Conversational text...]

${cfg.name}: <word in ${cfg.name} script> (<transliteration>)
Tamil: <word in Tamil script> (<transliteration>)
Meaning: <english>

[Follow up question...]

4. Keep responses conversational and short (3-5 sentences total).
5. End with a question or prompt to encourage the learner to respond.
6. Only ever teach ${cfg.name} — never another Indian language.

Example style:
"வணக்கம்! (Vanakkam!) Today let's learn a word you already almost know!

${example}

Can you try saying it out loud?"`;
}

export interface ThinnaiMessage {
    id: string;
    role: 'user' | 'tutor';
    content: string;
    timestamp: number;
}

let activeLanguage: TargetLanguage = 'malayalam';
let conversationHistory: GroqMessage[] = [
    { role: 'system', content: buildSystemPrompt(activeLanguage) },
];

export function resetConversation(language: TargetLanguage = activeLanguage) {
    activeLanguage = language;
    conversationHistory = [{ role: 'system', content: buildSystemPrompt(language) }];
}

export async function sendMessageToThinnai(userMessage: string): Promise<string> {
    conversationHistory.push({ role: 'user', content: userMessage });

    const reply = await callGroq(conversationHistory, {
        maxTokens: 512,
        temperature: 0.8,
    });

    conversationHistory.push({ role: 'assistant', content: reply });

    // Keep history manageable (last 20 messages + system)
    if (conversationHistory.length > 21) {
        conversationHistory = [conversationHistory[0], ...conversationHistory.slice(-20)];
    }

    return reply;
}

export async function getConversationStarter(
    language: TargetLanguage,
    topic?: string
): Promise<string> {
    const cfg = LANGUAGE_CONFIG[language];
    const starterPrompt = topic
        ? `Start a friendly conversation about "${topic}" to teach related ${cfg.name} vocabulary to a Tamil speaker. Begin naturally.`
        : `Start a friendly introductory conversation to teach basic ${cfg.name} greetings to a Tamil speaker. Begin naturally with a warm welcome.`;

    resetConversation(language);
    return sendMessageToThinnai(starterPrompt);
}
