import AsyncStorage from '@react-native-async-storage/async-storage';

const STREAK_KEY = '@kerala_immersion_streak';
const LAST_ACTIVE_KEY = '@kerala_immersion_last_active';

export interface StreakData {
    days: number;
    lastActive: string | null;
}

export async function getCurrentStreak(): Promise<StreakData> {
    try {
        const [streakStr, lastActive] = await Promise.all([
            AsyncStorage.getItem(STREAK_KEY),
            AsyncStorage.getItem(LAST_ACTIVE_KEY),
        ]);

        const currentStreak = streakStr ? parseInt(streakStr, 10) : 0;
        return { days: currentStreak, lastActive };
    } catch (error) {
        console.error('Error reading streak:', error);
        return { days: 0, lastActive: null };
    }
}

export async function processDailyActivity(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize to start of day

    try {
        const { days, lastActive } = await getCurrentStreak();

        let newStreak = days;

        if (!lastActive) {
            // First time ever using the app
            newStreak = 1;
        } else {
            const lastActiveDate = new Date(lastActive);
            lastActiveDate.setHours(0, 0, 0, 0);

            const diffTime = Math.abs(today.getTime() - lastActiveDate.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                // Active yesterday -> Increment
                newStreak += 1;
            } else if (diffDays > 1) {
                // Missed a day -> Reset
                newStreak = 1;
            }
            // If diffDays === 0, they already played today, do nothing to streak
        }

        // Save current state
        await AsyncStorage.setItem(STREAK_KEY, newStreak.toString());
        await AsyncStorage.setItem(LAST_ACTIVE_KEY, new Date().toISOString());

        return newStreak;
    } catch (error) {
        console.error('Error processing daily activity:', error);
        return 0; // Fallback
    }
}
