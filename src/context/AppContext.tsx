import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { processDailyActivity } from '../services/streakService';
import {
    TargetLanguage,
    LessonModule,
    getVocabByModule,
} from '../data/vocabData';

// ─── Types ────────────────────────────────────────────────
export interface VocabWord {
    id: string;
    script: string;
    transliteration: string;
    english: string;
    tamil?: string;
}

export interface RegionNode {
    id: LessonModule;
    name: string;
    subtitle: string;
    image: string;
    status: 'completed' | 'active' | 'locked';
    vocabWords: VocabWord[];
}

export interface QuizResult {
    wordId: string;
    matchPercentage: number;
    timestamp: number;
}

export interface AppState {
    language: TargetLanguage;
    /** Number of completed modules per language (linear beginner progression). */
    progress: Record<TargetLanguage, number>;
    regions: RegionNode[];
    streakDays: number;
    quizResults: QuizResult[];
    cookingProgress: Record<string, number>;
    hydrated: boolean;
}

// ─── Curriculum module definitions (same order for every language) ─────────
interface ModuleMeta {
    id: LessonModule;
    name: string;
    subtitle: string;
    image: string;
}

// A beginner naturally learns to READ the script first, then greetings,
// pronouns, numbers, and finally builds spoken vocabulary & simple sentences.
export const MODULE_META: ModuleMeta[] = [
    {
        id: 'script',
        name: 'Read the Script',
        subtitle: 'Lesson 1 • Alphabet & Sounds',
        image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 'greetings',
        name: 'Greetings',
        subtitle: 'Lesson 2 • Say Hello & Thanks',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnWoGgcWuag9zdb8j5Xg5txx3Qf9F93BkmVyzUn5wYggznCRPgvuddYx2J5evHkyoYt6NmSmrfLBH5RCXV0yOMw1TM-a67EZoqv3cSGuHQDudJaB6MmPK3B6ZMDv8YxuX64NPufy2umQosQZOfsMuLYpGGPNUtWuO6WewvhEnEji3Ct83CxkdzM0ZcEXplnZvghCtUOa8WD7hIxu6Ki9i164tVEuc9q6m5X-aG-p2FKGuSl61U-gJvn5xSEMkUh8Y71kgIFTY6L-7L',
    },
    {
        id: 'pronouns',
        name: 'Pronouns & People',
        subtitle: 'Lesson 3 • I, You, We, They',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMa4WIsI8IhCi2g90_iApA9qYNp_QCcDrxU1rrvqKcRGaJpXwmxxGDmSBwxvGUOCXENfOIhSYkvL4hUR-7axHiK8JCyCz9NWvskcF-WplnkHKr7ofnytq8476Mdgs3XwElc2k22zSHsWXIpaFJ9U0RsF4ERJ71SyQ3BVD9fmIDZj_PEf2_6A9EHbqZQ8PNwUsLnMpeUFRsXJfcICJh5nZ88qVVYGRdH0uzODe1gCKPQrmbfO78jiNYDw27ZGftWwRk-lU4y-7-YOwd',
    },
    {
        id: 'numbers',
        name: 'Numbers',
        subtitle: 'Lesson 4 • Counting 1–10',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUvlaU8VTgZ12af25kP-R-MSRYPusPgN9CKqPasHmF0kdoDpbHKNwiC_RVqJGx-ND7V2DO0NsJKneU7fKkfKz0aFstm9R0HAit2DtMQZT-9Ha8wn_B8Cdss8uw8mPZvfb3RvsNCxC_6QtMjXuKp99o1Z0ZyEZtgXG19XMm_smEB4QaGKa0NU44PaIBo5dqrA6SBOCOVsM0noVEGPowrZpoxUHKwxSi27Szk77rZoPR4lTlYLVxo4KzSxVhXpEu-m4vgzjRFsDBSLuT',
    },
    {
        id: 'travel',
        name: 'Travel & Directions',
        subtitle: 'Lesson 5 • Get Around',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJAC5wrVt4rkkfscRN8ql5Mu_9_EaX4o-YdtUOPGT1zaN5lQhR0iWk2jD3aYECZ5EpmpaheCskIR9ubrDXHd-mxeCb_x3nxHCBNrgND0ihwV4MxeuamFCZQ_hyZnzRZQvt1B6C_JmW1DjCFZiDZzhCIJTocGG2ATAOugCoPILPENqXkREuy2KV8WdutVxQKOyJf7tp4it_frJw0Tzvm9bU6IjBgemT5FYVo_pazjQ8aOu-dnVj4mpUK1B753a6iETJsHRbsivbb4N7',
    },
    {
        id: 'food',
        name: 'Food & Market',
        subtitle: 'Lesson 6 • Order & Buy',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 'verbs',
        name: 'Common Verbs',
        subtitle: 'Lesson 7 • Everyday Actions',
        image: 'https://images.unsplash.com/photo-1647792723326-0e1ce8e309cb?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 'nature',
        name: 'Nature & Places',
        subtitle: 'Lesson 8 • The World Around',
        image: 'https://images.unsplash.com/photo-1593693397690-362bb9a11500?q=80&w=600&auto=format&fit=crop',
    },
];

function buildRegions(language: TargetLanguage, completedCount: number): RegionNode[] {
    return MODULE_META.map((m, index) => {
        const words: VocabWord[] = getVocabByModule(language, m.id)
            .slice(0, 3)
            .map((w) => ({
                id: w.id,
                script: w.script,
                transliteration: w.transliteration,
                english: w.english,
                tamil: w.tamil,
            }));

        let status: RegionNode['status'];
        if (index < completedCount) status = 'completed';
        else if (index === completedCount) status = 'active';
        else status = 'locked';

        return { id: m.id, name: m.name, subtitle: m.subtitle, image: m.image, status, vocabWords: words };
    });
}

// ─── Actions ──────────────────────────────────────────────
type Action =
    | { type: 'SET_LANGUAGE'; language: TargetLanguage }
    | { type: 'COMPLETE_MODULE'; moduleId: LessonModule }
    | { type: 'ADD_QUIZ_RESULT'; result: QuizResult }
    | { type: 'UPDATE_COOKING_PROGRESS'; recipeId: string; progress: number }
    | { type: 'SET_STREAK'; days: number }
    | { type: 'HYDRATE'; payload: Partial<AppState> };

const initialLanguage: TargetLanguage = 'malayalam';
const initialProgress: Record<TargetLanguage, number> = { malayalam: 0, kannada: 0 };

const initialState: AppState = {
    language: initialLanguage,
    progress: initialProgress,
    regions: buildRegions(initialLanguage, 0),
    streakDays: 0,
    quizResults: [],
    cookingProgress: {},
    hydrated: false,
};

function appReducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case 'SET_LANGUAGE': {
            const regions = buildRegions(action.language, state.progress[action.language] || 0);
            return { ...state, language: action.language, regions };
        }
        case 'COMPLETE_MODULE': {
            const index = MODULE_META.findIndex((m) => m.id === action.moduleId);
            if (index === -1) return state;
            const current = state.progress[state.language] || 0;
            const newCount = Math.max(current, index + 1);
            const progress = { ...state.progress, [state.language]: newCount };
            return { ...state, progress, regions: buildRegions(state.language, newCount) };
        }
        case 'ADD_QUIZ_RESULT':
            return { ...state, quizResults: [...state.quizResults, action.result] };
        case 'UPDATE_COOKING_PROGRESS':
            return {
                ...state,
                cookingProgress: { ...state.cookingProgress, [action.recipeId]: action.progress },
            };
        case 'SET_STREAK':
            return { ...state, streakDays: action.days };
        case 'HYDRATE': {
            const merged = { ...state, ...action.payload, hydrated: true };
            return { ...merged, regions: buildRegions(merged.language, merged.progress[merged.language] || 0) };
        }
        default:
            return state;
    }
}

const STORAGE_KEY = '@kerala_immersion_app_state';

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | undefined>(
    undefined
);

export function AppProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(appReducer, initialState);

    // Hydrate persisted state on launch.
    useEffect(() => {
        (async () => {
            try {
                const stored = await AsyncStorage.getItem(STORAGE_KEY);
                if (stored) {
                    const parsed = JSON.parse(stored);
                    dispatch({
                        type: 'HYDRATE',
                        payload: {
                            language: parsed.language ?? initialLanguage,
                            progress: { ...initialProgress, ...(parsed.progress ?? {}) },
                            quizResults: parsed.quizResults ?? [],
                            cookingProgress: parsed.cookingProgress ?? {},
                        },
                    });
                } else {
                    dispatch({ type: 'HYDRATE', payload: {} });
                }
            } catch {
                dispatch({ type: 'HYDRATE', payload: {} });
            }
            const currentStreak = await processDailyActivity();
            dispatch({ type: 'SET_STREAK', days: currentStreak });
        })();
    }, []);

    // Persist relevant slices whenever they change (after hydration).
    useEffect(() => {
        if (!state.hydrated) return;
        AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                language: state.language,
                progress: state.progress,
                quizResults: state.quizResults.slice(-50),
                cookingProgress: state.cookingProgress,
            })
        ).catch(() => { });
    }, [state.language, state.progress, state.quizResults, state.cookingProgress, state.hydrated]);

    return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppContext() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useAppContext must be used within AppProvider');
    return context;
}
