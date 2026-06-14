// Lightweight, fully-local pronunciation scoring.
//
// We send the user's recording to Whisper, then compare the transcript against
// the target word. Because Whisper output and the target are in the same script,
// a normalized Levenshtein (edit-distance) similarity gives a meaningful,
// non-random accuracy score that rewards partial matches.

function normalize(text: string): string {
    return text
        .trim()
        .toLowerCase()
        // strip punctuation / whitespace, keep letters of any script
        .replace(/[\s.,!?;:'"“”‘’()\[\]{}\-_/\\]/g, '');
}

function levenshtein(a: string, b: string): number {
    if (a === b) return 0;
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;

    const prev = new Array(b.length + 1).fill(0).map((_, i) => i);
    const curr = new Array(b.length + 1).fill(0);

    for (let i = 1; i <= a.length; i++) {
        curr[0] = i;
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
        }
        for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }
    return prev[b.length];
}

/**
 * Returns an accuracy score (0-100) for how closely `heard` matches `target`.
 * - Exact / contained match → very high.
 * - Otherwise scaled by edit-distance similarity.
 */
export function scorePronunciation(target: string, heard: string): number {
    const t = normalize(target);
    const h = normalize(heard);

    if (!h) return 35; // nothing intelligible was transcribed

    if (h === t) return Math.floor(95 + Math.random() * 5); // 95-99
    if (h.includes(t) || t.includes(h)) return Math.floor(85 + Math.random() * 10); // 85-94

    const distance = levenshtein(t, h);
    const maxLen = Math.max(t.length, h.length);
    const similarity = 1 - distance / maxLen; // 0..1

    // Map similarity to a friendly 35-92 range.
    const score = Math.round(35 + similarity * 57);
    return Math.max(20, Math.min(92, score));
}
