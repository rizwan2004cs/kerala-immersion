// Groq API Configuration
// Using Groq's fast inference for real-time language learning interactions.
// The key is read from an Expo public env var (EXPO_PUBLIC_GROQ_API_KEY) so it
// is never committed to source control. Copy .env.example to .env and add yours.
export const GROQ_CONFIG = {
    apiKey: process.env.EXPO_PUBLIC_GROQ_API_KEY ?? '',
    baseUrl: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.3-70b-versatile', // Fast + high quality
    maxTokens: 1024,
    temperature: 0.7,
};

import { TargetLanguage } from '../data/vocabData';

export interface LanguageConfig {
    id: TargetLanguage;
    /** English display name. */
    name: string;
    /** Name written in its own script. */
    nativeName: string;
    /** BCP-47 locale used for expo-speech TTS. */
    ttsLocale: string;
    /** ISO-639-1 hint for Groq Whisper transcription. */
    whisperHint: string;
    /** Short two-letter tag for compact UI toggles. */
    tag: string;
    region: string;
}

export const LANGUAGE_CONFIG: Record<TargetLanguage, LanguageConfig> = {
    malayalam: {
        id: 'malayalam',
        name: 'Malayalam',
        nativeName: 'മലയാളം',
        ttsLocale: 'ml-IN',
        whisperHint: 'ml',
        tag: 'ML',
        region: 'Kerala',
    },
    kannada: {
        id: 'kannada',
        name: 'Kannada',
        nativeName: 'ಕನ್ನಡ',
        ttsLocale: 'kn-IN',
        whisperHint: 'kn',
        tag: 'KN',
        region: 'Karnataka',
    },
};

export const SUPPORTED_LANGUAGES: TargetLanguage[] = ['malayalam', 'kannada'];
