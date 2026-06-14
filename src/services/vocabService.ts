import AsyncStorage from '@react-native-async-storage/async-storage';
import { callGroq } from './groqClient';
import {
    offlineVocabData,
    getVocabByModule,
    getCognates,
    VocabEntry,
    TargetLanguage,
    LessonModule,
} from '../data/vocabData';
import { LANGUAGE_CONFIG } from './config';

export interface GeneratedVocab extends VocabEntry { }

const SEEN_WORDS_KEY = '@seen_words';

export async function getSeenWords(): Promise<Set<string>> {
    try {
        const stored = await AsyncStorage.getItem(SEEN_WORDS_KEY);
        return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
        return new Set();
    }
}

export async function markWordAsSeen(wordId: string): Promise<void> {
    try {
        const seen = await getSeenWords();
        seen.add(wordId);
        await AsyncStorage.setItem(SEEN_WORDS_KEY, JSON.stringify(Array.from(seen)));
    } catch (err) {
        console.error('Failed to mark word as seen', err);
    }
}

export async function resetSeenWords(): Promise<void> {
    await AsyncStorage.removeItem(SEEN_WORDS_KEY);
}

// ─── Public API ──────────────────────────────────

/**
 * Returns the curated curriculum words for a given language + lesson module.
 * Tracks "seen" words so repeated visits surface fresh content, looping once
 * all words in the module have been shown.
 */
export async function generateVocabForModule(
    language: TargetLanguage,
    module: LessonModule,
    count: number = 6
): Promise<GeneratedVocab[]> {
    const moduleWords = getVocabByModule(language, module);

    if (moduleWords.length === 0) {
        return offlineVocabData.filter((w) => w.language === language).slice(0, count);
    }

    const seenWords = await getSeenWords();
    let availableWords = moduleWords.filter((w) => !seenWords.has(w.id));

    if (availableWords.length < count) {
        availableWords = [...moduleWords];
    }

    // The script module is a reading lesson — keep its natural (ordered) sequence.
    const selected =
        module === 'script'
            ? availableWords.slice(0, Math.min(count || availableWords.length, availableWords.length))
            : availableWords.sort(() => 0.5 - Math.random()).slice(0, Math.min(count, availableWords.length));

    for (const w of selected) {
        await markWordAsSeen(w.id);
    }

    return selected;
}

export async function getWordExplanation(
    language: TargetLanguage,
    targetWord: string,
    tamilEquivalent: string
): Promise<string> {
    const langName = LANGUAGE_CONFIG[language].name;
    const prompt = `You are a Dravidian linguistics expert. Explain to a Tamil speaker how the ${langName} word "${targetWord}" relates to the Tamil word "${tamilEquivalent}".
Include: etymological connection, pronunciation tips, and a mnemonic to remember it.
Keep it strictly concise (3-4 sentences total). Do not use markdown like bolding.`;

    try {
        return await callGroq([{ role: 'user', content: prompt }]);
    } catch {
        return 'Explanation failed to load. The linguistic roots represent shared Dravidian origins.';
    }
}

export async function generateSharedRoots(
    language: TargetLanguage,
    count: number = 8
): Promise<GeneratedVocab[]> {
    const allRoots = getCognates(language);

    const seenWords = await getSeenWords();
    let availableWords = allRoots.filter((w) => !seenWords.has(w.id));

    if (availableWords.length < count) {
        availableWords = [...allRoots];
    }

    const shuffled = availableWords.sort(() => 0.5 - Math.random());
    const selected = shuffled
        .slice(0, Math.min(count, shuffled.length))
        .sort((a, b) => b.similarity - a.similarity);

    for (const w of selected) {
        await markWordAsSeen(w.id);
    }

    return selected;
}
